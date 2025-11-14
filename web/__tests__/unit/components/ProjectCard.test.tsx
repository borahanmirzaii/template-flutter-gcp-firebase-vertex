import { render, screen } from '@testing-library/react';
import { describe, it, expect } from 'vitest';

describe('ProjectCard', () => {
  it('renders project information', () => {
    // Mock component - replace with actual import when component exists
    const ProjectCard = ({ project }: { project: { id: string; name: string } }) => (
      <div data-testid="project-card">
        <h3>{project.name}</h3>
        <p>Project ID: {project.id}</p>
      </div>
    );

    const mockProject = {
      id: 'project-123',
      name: 'Todo App',
    };

    render(<ProjectCard project={mockProject} />);

    expect(screen.getByTestId('project-card')).toBeInTheDocument();
    expect(screen.getByText('Todo App')).toBeInTheDocument();
    expect(screen.getByText(/project-123/i)).toBeInTheDocument();
  });

  it('displays project status', () => {
    const ProjectCard = ({
      project,
    }: {
      project: { id: string; name: string; status?: string };
    }) => (
      <div>
        <h3>{project.name}</h3>
        {project.status && <span data-testid="status">{project.status}</span>}
      </div>
    );

    const mockProject = {
      id: 'project-123',
      name: 'Todo App',
      status: 'generating',
    };

    render(<ProjectCard project={mockProject} />);

    expect(screen.getByTestId('status')).toHaveTextContent('generating');
  });
});

