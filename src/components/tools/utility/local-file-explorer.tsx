'use client';

import * as React from 'react';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Folder, File, ChevronRight, ChevronDown, FileText, Image as ImageIcon, Music, Video, Code } from 'lucide-react';
import { cn } from '@/lib/utils';
import { ScrollArea } from '@/components/ui/scroll-area';

interface FileNode {
    name: string;
    type: 'file' | 'folder';
    size?: number;
    lastModified?: number;
    children?: FileNode[];
    path: string;
    fileObject?: File;
}

export function LocalFileExplorer() {
    const [fileTree, setFileTree] = React.useState<FileNode[]>([]);
    const [selectedFile, setSelectedFile] = React.useState<FileNode | null>(null);
    const [previewContent, setPreviewContent] = React.useState<string | null>(null);
    const fileInputRef = React.useRef<HTMLInputElement>(null);

    const handleFolderSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
        const files = e.target.files;
        if (!files || files.length === 0) return;

        const root: FileNode[] = [];

        // Convert FileList to array
        const fileArray = Array.from(files);

        fileArray.forEach(file => {
            const pathParts = (file.webkitRelativePath || file.name).split('/');
            let currentLevel = root;

            pathParts.forEach((part, index) => {
                const isFile = index === pathParts.length - 1;
                const path = pathParts.slice(0, index + 1).join('/');

                let existingNode = currentLevel.find(node => node.name === part);

                if (!existingNode) {
                    const newNode: FileNode = {
                        name: part,
                        type: isFile ? 'file' : 'folder',
                        path: path,
                        children: isFile ? undefined : [],
                        size: isFile ? file.size : undefined,
                        lastModified: isFile ? file.lastModified : undefined,
                        fileObject: isFile ? file : undefined
                    };
                    currentLevel.push(newNode);
                    existingNode = newNode;
                }

                if (!isFile && existingNode.children) {
                    currentLevel = existingNode.children;
                }
            });
        });

        setFileTree(root);
        setSelectedFile(null);
        setPreviewContent(null);
    };

    const handleFileClick = async (node: FileNode) => {
        setSelectedFile(node);
        if (node.type === 'file' && node.fileObject) {
            // Simple preview for text/image
            const file = node.fileObject;
            if (file.type.startsWith('text/') || file.name.endsWith('.txt') || file.name.endsWith('.md') || file.name.endsWith('.json') || file.name.endsWith('.ts') || file.name.endsWith('.tsx') || file.name.endsWith('.js')) {
                const text = await file.text();
                setPreviewContent(text);
            } else if (file.type.startsWith('image/')) {
                const reader = new FileReader();
                reader.onload = (e) => setPreviewContent(e.target?.result as string);
                reader.readAsDataURL(file);
            } else {
                setPreviewContent(null);
            }
        } else {
            setPreviewContent(null);
        }
    };

    const formatSize = (bytes: number) => {
        if (bytes === 0) return '0 B';
        const k = 1024;
        const sizes = ['B', 'KB', 'MB', 'GB', 'TB'];
        const i = Math.floor(Math.log(bytes) / Math.log(k));
        return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i];
    };

    const FileTreeNode = ({ node, level = 0 }: { node: FileNode, level?: number }) => {
        const [isOpen, setIsOpen] = React.useState(false);
        const hasChildren = node.children && node.children.length > 0;

        const getIcon = () => {
            if (node.type === 'folder') return isOpen ? <Folder className="h-4 w-4 text-blue-500" /> : <Folder className="h-4 w-4 text-blue-400" />;
            if (node.name.match(/\.(jpg|jpeg|png|gif|webp|svg)$/i)) return <ImageIcon className="h-4 w-4 text-purple-500" />;
            if (node.name.match(/\.(mp3|wav|ogg)$/i)) return <Music className="h-4 w-4 text-pink-500" />;
            if (node.name.match(/\.(mp4|webm|mov)$/i)) return <Video className="h-4 w-4 text-red-500" />;
            if (node.name.match(/\.(html|css|js|ts|tsx|json|xml)$/i)) return <Code className="h-4 w-4 text-yellow-500" />;
            return <FileText className="h-4 w-4 text-slate-400" />;
        };

        return (
            <div>
                <div
                    className={cn(
                        "flex items-center py-1 px-2 cursor-pointer hover:bg-slate-100 rounded text-sm transition-colors",
                        selectedFile?.path === node.path && "bg-blue-50 text-blue-700 font-medium"
                    )}
                    style={{ paddingLeft: `${level * 12 + 8}px` }}
                    onClick={() => {
                        if (hasChildren) setIsOpen(!isOpen);
                        handleFileClick(node);
                    }}
                >
                    <span className="mr-1 h-4 w-4 flex items-center justify-center">
                        {hasChildren && (isOpen ? <ChevronDown className="h-3 w-3" /> : <ChevronRight className="h-3 w-3" />)}
                    </span>
                    <span className="mr-2">{getIcon()}</span>
                    <span className="truncate">{node.name}</span>
                </div>
                {isOpen && hasChildren && (
                    <div>
                        {node.children!.map((child) => (
                            <FileTreeNode key={child.path} node={child} level={level + 1} />
                        ))}
                    </div>
                )}
            </div>
        );
    };

    return (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 h-[600px]">
            <Card className="lg:col-span-1 p-4 bg-white border border-slate-200 flex flex-col h-full">
                <div className="mb-4">
                    <input
                        type="file"
                        ref={fileInputRef}
                        // @ts-ignore - webkitdirectory is a non-standard attribute but supported by most browsers
                        webkitdirectory=""
                        directory=""
                        multiple
                        className="hidden"
                        onChange={handleFolderSelect}
                    />
                    <Button onClick={() => fileInputRef.current?.click()} className="w-full">
                        <Folder className="h-4 w-4 mr-2" /> Open Folder
                    </Button>
                </div>

                <div className="flex-1 overflow-hidden border rounded-md border-slate-100">
                    <ScrollArea className="h-full">
                        <div className="p-2">
                            {fileTree.length > 0 ? (
                                fileTree.map(node => <FileTreeNode key={node.path} node={node} />)
                            ) : (
                                <div className="text-center text-slate-400 py-12 text-sm">
                                    No folder selected
                                </div>
                            )}
                        </div>
                    </ScrollArea>
                </div>
            </Card>

            <Card className="lg:col-span-2 p-6 bg-white border border-slate-200 flex flex-col h-full">
                {selectedFile ? (
                    <div className="flex flex-col h-full">
                        <div className="flex justify-between items-start mb-4 border-b pb-4">
                            <div>
                                <h3 className="font-semibold text-lg">{selectedFile.name}</h3>
                                <p className="text-sm text-slate-500">{selectedFile.path}</p>
                            </div>
                            {selectedFile.size !== undefined && (
                                <div className="text-sm text-slate-500 bg-slate-100 px-2 py-1 rounded">
                                    {formatSize(selectedFile.size)}
                                </div>
                            )}
                        </div>
                        <div className="flex-1 overflow-auto bg-slate-50 rounded-md border border-slate-200 p-4 relative">
                            {previewContent !== null ? (
                                selectedFile.fileObject?.type.startsWith('image/') ? (
                                    /* eslint-disable-next-line @next/next/no-img-element */
                                    <img src={previewContent} alt={selectedFile.name} className="max-w-full h-auto mx-auto object-contain" />
                                ) : (
                                    <pre className="text-xs font-mono whitespace-pre-wrap break-all">{previewContent}</pre>
                                )
                            ) : (
                                <div className="flex items-center justify-center h-full text-slate-400 flex-col">
                                    <File className="h-16 w-16 mb-4 opacity-20" />
                                    <p>No preview available for this file type</p>
                                </div>
                            )}
                        </div>
                    </div>
                ) : (
                    <div className="flex items-center justify-center h-full text-slate-400 flex-col">
                        <Folder className="h-20 w-20 mb-4 opacity-20" />
                        <p className="text-lg">Select a file to view details</p>
                    </div>
                )}
            </Card>
        </div>
    );
}
