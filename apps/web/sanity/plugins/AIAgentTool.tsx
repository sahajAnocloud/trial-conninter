import { useState } from 'react';
import { Card, Text, TextInput, Button, Stack, Box, Spinner, Inline, Flex } from '@sanity/ui';
import { SparklesIcon } from '@sanity/icons';

export function AIAgentTool() {
    const [topic, setTopic] = useState('');
    const [isLoading, setIsLoading] = useState(false);
    const [status, setStatus] = useState<string>('');
    const [error, setError] = useState<string>('');
    const [success, setSuccess] = useState<boolean>(false);
    const [draft, setDraft] = useState<any>(null);
    const [authors, setAuthors] = useState<{_id: string, name: string}[]>([]);
    const [categories, setCategories] = useState<{_id: string, title: string}[]>([]);
    const [selectedAuthor, setSelectedAuthor] = useState('');
    const [selectedCategory, setSelectedCategory] = useState('');
    const [isPublishing, setIsPublishing] = useState(false);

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

            console.log("Draft response from API:", data);

            if (data.success && data.draft) {
                setDraft(data.draft);
                setAuthors(data.authors || []);
                setCategories(data.categories || []);
                if (data.authors?.length > 0) setSelectedAuthor(data.authors[0]._id);
                if (data.categories?.length > 0) setSelectedCategory(data.categories[0]._id);
                setStatus('Draft generated! Please review and finalize.');
            }
        } catch (err: unknown) {
            const errorMessage = err instanceof Error ? err.message : 'An unexpected error occurred.';
            setError(errorMessage);
        } finally {
            setIsLoading(false);
        }
    };

    const handlePublish = async () => {
        if (!draft) return;
        setIsPublishing(true);
        setError('');
        try {
            const response = await fetch('/api/blog/publish', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    ...draft,
                    authorId: selectedAuthor,
                    categoryId: selectedCategory
                }),
            });

            if (!response.ok) {
                const data = await response.json();
                throw new Error(data.error || 'Failed to publish');
            }

            setSuccess(true);
            setDraft(null);
            setTopic('');
            setStatus('Successfully published to Sanity!');
        } catch (err: unknown) {
            const errorMessage = err instanceof Error ? err.message : 'An unexpected error occurred.';
            setError(errorMessage);
        } finally {
            setIsPublishing(false);
        }
    };

    return (
        <Card padding={4} sizing="border">
            <Stack space={4}>
                <div style={{ paddingBottom: '16px', borderBottom: '1px solid var(--card-border-color)', marginBottom: '16px' }}>
                    <Text size={2} weight="bold">
                        <Inline space={2}><SparklesIcon /> AI Blog Generator</Inline>
                    </Text>
                </div>

                <Card padding={4} radius={2} shadow={1} tone="transparent">
                    <Stack space={4}>
                        <Text muted>
                            Enter a topic and our generic AI agent will automatically create a blog post, complete with SEO metadata and a professional curated healthcare image.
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
                            text={isLoading ? status : draft ? 'Regenerate Draft' : 'Generate Draft'}
                            tone="primary"
                            disabled={isLoading || isPublishing || !topic.trim()}
                            onClick={handleGenerate}
                            padding={3}
                        />

                        {draft && (
                            <Card padding={4} radius={2} shadow={1} border tone="default">
                                <Stack space={4}>
                                    <Text weight="bold" size={1}>Review & Finalize</Text>
                                    
                                    <Box>
                                        <Text size={1} weight="semibold" style={{ marginBottom: '8px', display: 'block' }}>Title</Text>
                                        <TextInput 
                                            value={draft.title} 
                                            onChange={(e) => setDraft({ ...draft, title: e.currentTarget.value })} 
                                        />
                                    </Box>

                                    <Flex gap={3}>
                                        <Box flex={1}>
                                            <Text size={1} weight="semibold" style={{ marginBottom: '8px', display: 'block' }}>Author</Text>
                                            <select 
                                                value={selectedAuthor} 
                                                onChange={(e) => setSelectedAuthor(e.currentTarget.value)}
                                                style={{ width: '100%', padding: '8px', borderRadius: '4px', border: '1px solid var(--card-border-color)', background: 'var(--card-bg-color)', color: 'var(--card-fg-color)' }}
                                            >
                                                {authors.map(a => <option key={a._id} value={a._id}>{a.name}</option>)}
                                            </select>
                                        </Box>
                                        <Box flex={1}>
                                            <Text size={1} weight="semibold" style={{ marginBottom: '8px', display: 'block' }}>Category</Text>
                                            <select 
                                                value={selectedCategory} 
                                                onChange={(e) => setSelectedCategory(e.currentTarget.value)}
                                                style={{ width: '100%', padding: '8px', borderRadius: '4px', border: '1px solid var(--card-border-color)', background: 'var(--card-bg-color)', color: 'var(--card-fg-color)' }}
                                            >
                                                {categories.map(c => <option key={c._id} value={c._id}>{c.title}</option>)}
                                            </select>
                                        </Box>
                                    </Flex>

                                    <Box>
                                        <Text size={1} weight="semibold" style={{ marginBottom: '8px', display: 'block' }}>SEO Excerpt</Text>
                                        <textarea 
                                            value={draft.excerpt} 
                                            onChange={(e) => setDraft({ ...draft, excerpt: e.currentTarget.value })}
                                            rows={3}
                                            style={{ width: '100%', padding: '8px', borderRadius: '4px', border: '1px solid var(--card-border-color)', background: 'var(--card-bg-color)', color: 'var(--card-fg-color)', resize: 'vertical' }}
                                        />
                                    </Box>

                                    <Button
                                        icon={isPublishing ? Spinner : SparklesIcon}
                                        text={isPublishing ? 'Publishing...' : 'Confirm & Publish to Sanity'}
                                        tone="positive"
                                        disabled={isPublishing || isLoading}
                                        onClick={handlePublish}
                                        padding={3}
                                    />
                                </Stack>
                            </Card>
                        )}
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
