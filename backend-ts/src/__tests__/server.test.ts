import request from 'supertest'
import { app } from '../server'

describe('POST /api/generate', () => {
  it('validates input', async () => {
    const res = await request(app).post('/api/generate').send({})
    expect(res.status).toBe(400)
  })

  it('accepts valid payload', async () => {
    // Mock OpenAI call
    const mod = await import('../openai')
    vi.spyOn(mod, 'callOpenAI').mockResolvedValue([
      { platform: 'twitter', content: 'Tweet' },
    ])

    const res = await request(app)
      .post('/api/generate')
      .send({
        product: {
          name: 'EcoBottle',
          description: 'A valid description with enough characters',
          price: 10,
          tone: 'professional',
        },
      })

    expect(res.status).toBe(200)
    expect(res.body.posts.length).toBeGreaterThan(0)
  })
})


