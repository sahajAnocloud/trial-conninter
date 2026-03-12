import { useState } from 'react';
import { Card, Text, TextInput, Button, Stack, Box, Spinner, Inline, Flex } from '@sanity/ui';
import { SparklesIcon, LeaveIcon } from '@sanity/icons';
import { signOut } from 'next-auth/react';

export function AIAgentTool() {
    const [topic, setTopic] = useState('');
    const [isLoading, setIsLoading] = useState(false);
    const [status, setStatus] = useState<string>('');
    const [error, setError] = useState<string>('');
    const [success, setSuccess] = useState<boolean>(false);

    const handleGenerate = async () => {
        if (!topic.trim()) {
            setError('Please enter a topic.');
            return;
        }

        setIsLoading(true);
        setError('');
        setSuccess(false);
        setStatus('Initializing AI Agent...');

        try {
            const response = await fetch('/api/agent/generate', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ topic }),
            });

            const data = await response.json();

            if (!response.ok) {
                throw new Error(data.error || 'Failed to generate content');
            }

            setStatus('Successfully created post!');
            setSuccess(true);
            setTopic('');
        } catch (err: unknown) {
            const errorMessage = err instanceof Error ? err.message : 'An unexpected error occurred.';
            setError(errorMessage);
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <Card padding={4} sizing="border">
            <Stack space={4}>
                <div style={{ paddingBottom: '16px', borderBottom: '1px solid var(--neutral-200)', marginBottom: '16px' }}>
                    <Flex align="center" justify="space-between">
                        <Text size={2} weight="bold">
                            <Inline space={2} ><SparklesIcon /> AI Blog Generator</Inline>
                        </Text>
                        <Button
                            fontSize={2}
                            icon={LeaveIcon}
                            padding={3}
                            text="Sign Out"
                            tone="critical"
                            mode="bleed"
                            style={{
                                borderRadius: '8px',
                                transition: 'all 0.2s ease',
                                fontWeight: 600
                            }}
                            onClick={() => signOut({ callbackUrl: '/admin/login' })}
                        />
                    </Flex>
                </div>

                <Card padding={4} radius={2} shadow={1} tone="transparent">
                    <Stack space={4}>
                        <Text muted>
                            Enter a topic and our generic AI agent will automatically create a blog post, complete with SEO metadata and a custom DALL-E image.
                        </Text>

                        <TextInput
                            onChange={(e) => setTopic(e.currentTarget.value)}
                            value={topic}
                            placeholder="e.g. The Future of 5G in Healthcare..."
                            disabled={isLoading}
                        />

                        {error && (
                            <Card padding={3} radius={2} tone="critical">
                                <Text size={1}>{error}</Text>
                            </Card>
                        )}

                        {success && (
                            <Card padding={3} radius={2} tone="positive">
                                <Text size={1}>Blog post created successfully! Check your Posts list.</Text>
                            </Card>
                        )}

                        <Button
                            icon={isLoading ? Spinner : SparklesIcon}
                            text={isLoading ? status : 'Generate Complete Blog Post'}
                            tone="primary"
                            disabled={isLoading || !topic.trim()}
                            onClick={handleGenerate}
                            padding={3}
                        />
                    </Stack>
                </Card>
            </Stack>
        </Card>
    );
}

export const aiAgentPlugin = {
    name: 'ai-agent',
    title: 'AI Agent',
    icon: SparklesIcon,
    component: AIAgentTool,
};
