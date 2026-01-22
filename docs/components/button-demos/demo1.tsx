import { Button } from '@bizjs/iui'

export default function Demo() {
  return (
    <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
      <Button buttonType="primary">Primary</Button>
      <Button buttonType="default">Default</Button>
      <Button buttonType="dashed">Dashed</Button>
      <Button buttonType="text">Text</Button>
      <Button buttonType="link">Link</Button>
    </div>
  )
}
