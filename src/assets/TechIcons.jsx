import React from 'react';
import {
  Atom,
  Bot,
  Boxes,
  Braces,
  Brain,
  Code2,
  Cpu,
  Database,
  FileCode2,
  FileSearch,
  GitBranch,
  GitFork,
  Github,
  Globe,
  Layers,
  LayoutGrid,
  Link2,
  MessageSquareCode,
  Network,
  Palette,
  Search,
  Server,
  Sparkles,
  Terminal,
  Workflow,
  Zap,
} from 'lucide-react';

/**
 * Thin-stroke (1.5px) monochromatic icon mapper for technical skills and AI tools.
 */
export function TechIcon({ iconKey, className = 'w-4 h-4' }) {
  switch (iconKey) {
    case 'html5':
      return <FileCode2 className={className} strokeWidth={1.5} />;
    case 'css3':
      return <Palette className={className} strokeWidth={1.5} />;
    case 'bootstrap':
      return <LayoutGrid className={className} strokeWidth={1.5} />;
    case 'javascript':
      return <Braces className={className} strokeWidth={1.5} />;
    case 'react':
      return <Atom className={className} strokeWidth={1.5} />;
    case 'nodejs':
      return <Server className={className} strokeWidth={1.5} />;
    case 'express':
      return <Terminal className={className} strokeWidth={1.5} />;
    case 'api':
      return <Globe className={className} strokeWidth={1.5} />;
    case 'mongodb':
      return <Database className={className} strokeWidth={1.5} />;
    case 'git':
      return <GitBranch className={className} strokeWidth={1.5} />;
    case 'github':
      return <Github className={className} strokeWidth={1.5} />;
    case 'vscode':
      return <Code2 className={className} strokeWidth={1.5} />;
    // AI & Emerging Technologies
    case 'llm':
      return <Brain className={className} strokeWidth={1.5} />;
    case 'prompt':
      return <MessageSquareCode className={className} strokeWidth={1.5} />;
    case 'gemini':
      return <Sparkles className={className} strokeWidth={1.5} />;
    case 'openai':
      return <Cpu className={className} strokeWidth={1.5} />;
    case 'huggingface':
      return <Boxes className={className} strokeWidth={1.5} />;
    case 'ollama':
      return <Terminal className={className} strokeWidth={1.5} />;
    case 'rag':
      return <FileSearch className={className} strokeWidth={1.5} />;
    case 'langchain':
      return <Link2 className={className} strokeWidth={1.5} />;
    case 'llamaindex':
      return <Layers className={className} strokeWidth={1.5} />;
    case 'embeddings':
      return <Network className={className} strokeWidth={1.5} />;
    case 'vectordb':
      return <Database className={className} strokeWidth={1.5} />;
    case 'search':
      return <Search className={className} strokeWidth={1.5} />;
    case 'langgraph':
      return <GitFork className={className} strokeWidth={1.5} />;
    case 'agents':
      return <Bot className={className} strokeWidth={1.5} />;
    case 'n8n':
      return <Workflow className={className} strokeWidth={1.5} />;
    case 'automation':
      return <Zap className={className} strokeWidth={1.5} />;
    case 'python':
      return <Code2 className={className} strokeWidth={1.5} />;
    case 'fastapi':
      return <Zap className={className} strokeWidth={1.5} />;
    case 'chromadb':
    case 'pinecone':
    case 'qdrant':
      return <Database className={className} strokeWidth={1.5} />;
    default:
      return <Code2 className={className} strokeWidth={1.5} />;
  }
}
