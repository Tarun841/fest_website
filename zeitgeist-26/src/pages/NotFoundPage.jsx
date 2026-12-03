import PageHeader from '../components/common/PageHeader/PageHeader.jsx'
import Button from '../components/common/Button/Button.jsx'
import { usePageMeta } from '../hooks/usePageMeta.js'

function NotFoundPage() {
  usePageMeta('Page not found')
  return (
    <PageHeader
      eyebrow="404"
      title="Page not found"
      lead="The page you are looking for doesn’t exist or has moved."
    >
      <Button to="/">Back to home</Button>
      <Button to="/#events" variant="outline">
        Explore Events
      </Button>
    </PageHeader>
  )
}

export default NotFoundPage
