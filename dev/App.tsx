import { useState } from 'react'
import { Button } from '../src/components/Button'
import { useTheme } from '../src/hooks/use-theme'

export default function App() {
  const { theme, setTheme } = useTheme()
  const [loading, setLoading] = useState(false)

  const handleLoadingClick = () => {
    setLoading(true)
    setTimeout(() => setLoading(false), 2000)
  }

  return (
    <div className="min-h-screen bg-background text-foreground p-8">
      <div className="max-w-4xl mx-auto space-y-8">
        <header className="flex justify-between items-center">
          <h1 className="text-4xl font-bold">@bizjs/iui Development</h1>
          <Button
            buttonType="default"
            onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
          >
            {theme === 'dark' ? '🌞' : '🌙'} Toggle Theme
          </Button>
        </header>

        <section className="space-y-4">
          <h2 className="text-2xl font-semibold">Button Types</h2>
          <div className="flex gap-2 flex-wrap">
            <Button buttonType="primary">Primary</Button>
            <Button buttonType="default">Default</Button>
            <Button buttonType="dashed">Dashed</Button>
            <Button buttonType="text">Text</Button>
            <Button buttonType="link">Link</Button>
          </div>
        </section>

        <section className="space-y-4">
          <h2 className="text-2xl font-semibold">Danger Buttons</h2>
          <div className="flex gap-2 flex-wrap">
            <Button danger>Danger</Button>
            <Button buttonType="primary" danger>
              Primary Danger
            </Button>
            <Button buttonType="text" danger>
              Text Danger
            </Button>
          </div>
        </section>

        <section className="space-y-4">
          <h2 className="text-2xl font-semibold">Loading State</h2>
          <div className="flex gap-2 flex-wrap">
            <Button loading>Loading</Button>
            <Button buttonType="primary" loading={loading} onClick={handleLoadingClick}>
              {loading ? 'Loading...' : 'Click to Load'}
            </Button>
          </div>
        </section>

        <section className="space-y-4">
          <h2 className="text-2xl font-semibold">Block Buttons</h2>
          <div className="space-y-2">
            <Button block>Block Button</Button>
            <Button buttonType="primary" block>
              Primary Block
            </Button>
          </div>
        </section>

        <section className="space-y-4">
          <h2 className="text-2xl font-semibold">Custom Styles</h2>
          <div className="flex gap-2 flex-wrap">
            <Button
              buttonType="primary"
              styles={{
                root: {
                  borderRadius: '20px',
                  padding: '12px 32px',
                },
              }}
            >
              Custom Styles
            </Button>
            <Button
              buttonType="primary"
              classNames={{
                root: 'rounded-full px-8 shadow-lg',
              }}
            >
              Custom Classes
            </Button>
          </div>
        </section>

        <section className="space-y-4">
          <h2 className="text-2xl font-semibold">Disabled State</h2>
          <div className="flex gap-2 flex-wrap">
            <Button disabled>Disabled</Button>
            <Button buttonType="primary" disabled>
              Primary Disabled
            </Button>
          </div>
        </section>
      </div>
    </div>
  )
}
