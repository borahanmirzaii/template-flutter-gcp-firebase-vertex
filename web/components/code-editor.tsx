// Monaco Code Editor Component
// Purpose: Display and browse generated Flutter code files
// Effect: Allows users to preview code in VS Code-like interface
// Decision: Use Monaco Editor (VS Code editor) for best code viewing experience

'use client';

import { useState } from 'react';
import Editor from '@monaco-editor/react';
import { Card } from '@/components/ui/card';
import { ScrollArea } from '@/components/ui/scroll-area';

interface CodeFile {
  path: string;
  content: string;
  language: string;
}

interface CodeEditorProps {
  files: CodeFile[];
}

export function CodeEditor({ files }: CodeEditorProps) {
  const [selectedFile, setSelectedFile] = useState<CodeFile | null>(
    files.length > 0 ? files[0] : null
  );

  if (files.length === 0) {
    return (
      <Card className="p-12 text-center">
        <p className="text-muted-foreground">No files to display yet</p>
      </Card>
    );
  }

  return (
    <div className="flex h-full border rounded-lg overflow-hidden">
      {/* File Tree */}
      <div className="w-64 border-r bg-muted/50 p-4">
        <h3 className="font-semibold mb-4 text-sm">Files</h3>
        <ScrollArea className="h-full">
          <div className="space-y-1">
            {files.map((file) => (
              <button
                key={file.path}
                onClick={() => setSelectedFile(file)}
                className={`w-full text-left px-3 py-2 rounded text-sm hover:bg-accent transition-colors ${
                  selectedFile?.path === file.path ? 'bg-accent font-medium' : ''
                }`}
              >
                <span className="truncate block">{file.path}</span>
              </button>
            ))}
          </div>
        </ScrollArea>
      </div>

      {/* Editor */}
      <div className="flex-1">
        {selectedFile ? (
          <Editor
            height="100%"
            language={selectedFile.language || 'dart'}
            value={selectedFile.content}
            theme="vs-dark"
            options={{
              readOnly: true,
              minimap: { enabled: true },
              fontSize: 14,
              wordWrap: 'on',
              lineNumbers: 'on',
              folding: true,
              scrollBeyondLastLine: false,
            }}
          />
        ) : (
          <div className="flex items-center justify-center h-full text-muted-foreground">
            Select a file to view
          </div>
        )}
      </div>
    </div>
  );
}

