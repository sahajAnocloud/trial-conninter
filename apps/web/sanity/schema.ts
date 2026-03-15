import { type SchemaTypeDefinition } from 'sanity'

import blockContent from './schemas/blockContent'
import category from './schemas/category'
import post from './schemas/post'
import author from './schemas/author'
import video from './schemas/video'
import subscriber from './schemas/subscriber'

export const schema: { types: SchemaTypeDefinition[] } = {
    types: [post, author, category, blockContent, video, subscriber],
}
