/**
 * Test Script for AI Agents System
 * 
 * Tests individual agents and the complete workflow.
 * Run with: npx tsx scripts/test-agents.ts
 */

import { OrchestratorAgent } from '../agents/orchestrator/orchestrator';
import { execute as requirementsExecute } from '../agents/requirements/requirements-agent';
import { execute as architectureExecute } from '../agents/architecture/architecture-agent';
import { validateEnvironment } from '../agents/lib/env';

/**
 * Tests Requirements Agent
 */
async function testRequirementsAgent() {
  console.log('\n🧪 Testing Requirements Agent...');
  
  const userInput = 'Create a todo app with Firebase authentication and dark mode support';
  
  try {
    const result = await requirementsExecute(userInput);
    
    if (result.success && result.data) {
      console.log('✅ Requirements Agent passed');
      console.log('   App Name:', result.data.appName);
      console.log('   Features:', result.data.features.length);
      console.log('   Platforms:', result.data.platforms.join(', '));
      return result.data;
    } else {
      console.error('❌ Requirements Agent failed:', result.error);
      return null;
    }
  } catch (error) {
    console.error('❌ Requirements Agent error:', error);
    return null;
  }
}

/**
 * Tests Architecture Agent
 */
async function testArchitectureAgent(requirements: any) {
  console.log('\n🧪 Testing Architecture Agent...');
  
  try {
    const result = await architectureExecute({ requirements });
    
    if (result.success && result.data) {
      console.log('✅ Architecture Agent passed');
      console.log('   Features:', result.data.structure.features.length);
      console.log('   State Management:', result.data.stateManagement);
      console.log('   Navigation:', result.data.navigation);
      return result.data;
    } else {
      console.error('❌ Architecture Agent failed:', result.error);
      return null;
    }
  } catch (error) {
    console.error('❌ Architecture Agent error:', error);
    return null;
  }
}

/**
 * Tests Orchestrator Agent (full workflow)
 */
async function testOrchestratorAgent() {
  console.log('\n🧪 Testing Orchestrator Agent (full workflow)...');
  
  const projectId = `test-${Date.now()}`;
  const userInput = 'Create a simple todo app';
  
  try {
    const orchestrator = new OrchestratorAgent(projectId);
    const workflowState = await orchestrator.execute(userInput);
    
    console.log('✅ Orchestrator Agent workflow completed');
    console.log('   Status:', workflowState.status);
    console.log('   Progress:', workflowState.progress + '%');
    console.log('   Agents executed:', Object.keys(workflowState.results).length);
    console.log('   Errors:', workflowState.errors.length);
    
    return workflowState;
  } catch (error) {
    console.error('❌ Orchestrator Agent error:', error);
    return null;
  }
}

/**
 * Main test function
 */
async function main() {
  console.log('🚀 Starting AI Agents System Tests\n');
  
  // Validate environment
  try {
    validateEnvironment();
    console.log('✅ Environment variables validated');
  } catch (error) {
    console.error('❌ Environment validation failed:', (error as Error).message);
    console.log('\nPlease check your .env file or environment configuration.');
    process.exit(1);
  }
  
  // Test individual agents
  const requirements = await testRequirementsAgent();
  if (!requirements) {
    console.log('\n⚠️  Skipping Architecture Agent test (Requirements failed)');
    return;
  }
  
  const architecture = await testArchitectureAgent(requirements);
  if (!architecture) {
    console.log('\n⚠️  Architecture Agent test failed');
  }
  
  // Test full workflow (commented out by default - takes longer)
  // Uncomment to test full workflow:
  // await testOrchestratorAgent();
  
  console.log('\n✅ Tests completed!');
}

// Run tests
main().catch(error => {
  console.error('Fatal error:', error);
  process.exit(1);
});

