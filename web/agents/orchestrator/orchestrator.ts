/**
 * Orchestrator Agent
 * 
 * Coordinates all 13 AI agents to generate complete Flutter applications.
 * Manages workflow state, error handling, and real-time progress updates.
 */

import { WorkflowState, WorkflowStatus, AgentResult, AgentConfig } from '../lib/types';
import { AGENT_REGISTRY } from './types';
import { executeWithRetry, executeWithTimeout, createAgentError } from '../lib/errors';
import { getCachedResult, cacheResult } from '../lib/cache';
import { trackExecution, trackCost } from '../lib/monitoring';
import { getModelForAgent } from '../lib/model-selector';

export class OrchestratorAgent {
  private state: WorkflowState;
  private firestore: any; // Will be initialized lazily

  constructor(projectId: string) {
    this.state = {
      projectId,
      status: 'initializing',
      currentAgent: null,
      results: {},
      errors: [],
      startedAt: new Date(),
      updatedAt: new Date(),
      progress: 0,
    };
  }

  /**
   * Executes the complete workflow
   * 
   * @param userInput - Natural language description of the app
   * @returns Final workflow state
   */
  async execute(userInput: string): Promise<WorkflowState> {
    try {
      this.state.status = 'requirements';
      await this.updateProgress(10);

      // Step 1: Requirements Agent
      await this.runAgent('requirements', userInput);
      await this.updateProgress(15);

      // Step 2: RAG Agent (retrieve similar code in parallel)
      const ragPromise = this.runAgent('rag', {
        requirements: this.state.results.requirements?.data,
      });

      // Step 3: Architecture Agent
      this.state.status = 'architecture';
      await this.runAgent('architecture', {
        requirements: this.state.results.requirements?.data,
      });
      await this.updateProgress(25);

      // Step 4: UI/UX Agent
      this.state.status = 'design';
      await this.runAgent('uiux', {
        requirements: this.state.results.requirements?.data,
        architecture: this.state.results.architecture?.data,
      });
      await this.updateProgress(35);

      // Wait for RAG results
      await ragPromise;
      await this.updateProgress(40);

      // Step 5: Frontend Agent (uses RAG results)
      this.state.status = 'coding';
      const frontendPromise = this.runAgent('frontend', {
        requirements: this.state.results.requirements?.data,
        architecture: this.state.results.architecture?.data,
        uiux: this.state.results.uiux?.data,
        similarCode: this.state.results.rag?.data,
      });

      // Step 6: Backend Agent (parallel with Frontend)
      const backendPromise = this.runAgent('backend', {
        requirements: this.state.results.requirements?.data,
        architecture: this.state.results.architecture?.data,
      });

      // Wait for both to complete
      await Promise.all([frontendPromise, backendPromise]);
      await this.updateProgress(70);

      // Step 7: QA Agent
      this.state.status = 'qa';
      await this.runAgent('qa', {
        frontend: this.state.results.frontend?.data,
        backend: this.state.results.backend?.data,
      });
      await this.updateProgress(80);

      // Step 8: Codegen Agent
      await this.runAgent('codegen', {
        frontend: this.state.results.frontend?.data,
        backend: this.state.results.backend?.data,
        qa: this.state.results.qa?.data,
      });
      await this.updateProgress(90);

      // Step 9: Docs Agent
      await this.runAgent('docs', {
        codegen: this.state.results.codegen?.data,
      });
      await this.updateProgress(95);

      // Step 10: Build Agent (non-AI)
      this.state.status = 'building';
      await this.triggerBuild();
      await this.updateProgress(100);

      this.state.status = 'completed';
      this.state.updatedAt = new Date();
      await this.updateFirestore();

      return this.state;
    } catch (error) {
      this.state.status = 'failed';
      this.state.errors.push((error as Error).message);
      this.state.updatedAt = new Date();
      await this.updateFirestore();
      throw createAgentError(
        'Workflow execution failed',
        'orchestrator',
        error as Error,
        { state: this.state }
      );
    }
  }

  /**
   * Runs an agent with error handling, caching, and monitoring
   * 
   * @param agentName - Name of the agent to run
   * @param input - Input data for the agent
   */
  private async runAgent(agentName: string, input: any): Promise<void> {
    const startTime = Date.now();
    this.state.currentAgent = agentName;
    await this.updateFirestore();

    try {
      // Check cache first
      const cached = getCachedResult(agentName, input);
      if (cached && cached.success) {
        console.log(`Using cached result for ${agentName}`);
        this.state.results[agentName] = cached;
        return;
      }

      // Get agent configuration
      const agentConfig = AGENT_REGISTRY[agentName];
      if (!agentConfig) {
        throw new Error(`Unknown agent: ${agentName}`);
      }

      // Dynamic import of agent
      const agentModule = await import(`../${agentName}/${agentName}-agent`);
      if (!agentModule.execute) {
        throw new Error(`Agent ${agentName} does not export execute function`);
      }

      // Execute agent with timeout and retry
      const result = await executeWithTimeout(
        () => executeWithRetry(
          () => agentModule.execute(input, agentConfig.model, agentConfig),
          agentConfig.maxRetries || 3,
          1000
        ),
        agentConfig.timeout || 60000
      ) as AgentResult<any>;

      // Track execution
      const duration = Date.now() - startTime;
      trackExecution(agentName, result, duration);

      // Track cost if tokens are available
      if (result.tokensUsed) {
        trackCost(
          agentName,
          agentConfig.model,
          result.tokensUsed,
          0 // Output tokens tracked separately if available
        );
      }

      // Cache result
      cacheResult(agentName, input, result);

      // Store result
      this.state.results[agentName] = result;

      if (!result.success) {
        throw new Error(result.error || `Agent ${agentName} failed`);
      }
    } catch (error) {
      const duration = Date.now() - startTime;
      const errorMessage = (error as Error).message;
      
      this.state.errors.push(`${agentName}: ${errorMessage}`);
      
      // Track failed execution
      trackExecution(agentName, {
        success: false,
        error: errorMessage,
        duration,
      }, duration);

      throw createAgentError(
        `Agent ${agentName} execution failed: ${errorMessage}`,
        agentName,
        error as Error,
        { input, duration }
      );
    }
  }

  /**
   * Updates progress percentage
   */
  private async updateProgress(percentage: number): Promise<void> {
    this.state.progress = percentage;
    this.state.updatedAt = new Date();
    await this.updateFirestore();
  }

  /**
   * Updates Firestore with current state
   */
  private async updateFirestore(): Promise<void> {
    try {
      // Lazy import to avoid issues if Firestore is not configured
      if (!this.firestore) {
        const { getFirestore } = await import('firebase/firestore');
        const { initializeApp, getApps } = await import('firebase/app');
        
        // Initialize Firebase if needed
        if (getApps().length === 0) {
          // Firebase config should be in environment variables
          initializeApp({
            // Config will be loaded from environment
          });
        }
        
        this.firestore = getFirestore();
      }

      const { doc, setDoc } = await import('firebase/firestore');
      
      await setDoc(
        doc(this.firestore, 'projects', this.state.projectId, 'realtime', 'status'),
        {
          status: this.state.status,
          currentAgent: this.state.currentAgent,
          progress: this.state.progress,
          updatedAt: this.state.updatedAt,
          errors: this.state.errors,
        },
        { merge: true }
      );
    } catch (error) {
      // Log but don't fail workflow if Firestore update fails
      console.warn('Failed to update Firestore:', error);
    }
  }

  /**
   * Triggers Cloud Build for the generated project
   */
  private async triggerBuild(): Promise<void> {
    try {
      const codegenResult = this.state.results.codegen;
      if (!codegenResult || !codegenResult.success) {
        throw new Error('Codegen must complete successfully before build');
      }

      const response = await fetch('/api/build/trigger', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          projectId: this.state.projectId,
          files: codegenResult.data,
        }),
      });

      if (!response.ok) {
        const errorData = await response.json().catch(() => ({}));
        throw new Error(
          `Build trigger failed: ${errorData.error || response.statusText}`
        );
      }
    } catch (error) {
      throw createAgentError(
        'Build trigger failed',
        'build',
        error as Error,
        { projectId: this.state.projectId }
      );
    }
  }

  /**
   * Gets current workflow state
   */
  getState(): WorkflowState {
    return { ...this.state };
  }

  /**
   * Gets result from a specific agent
   */
  getAgentResult(agentName: string): AgentResult | undefined {
    return this.state.results[agentName];
  }
}

