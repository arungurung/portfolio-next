import type { ReactNode } from 'react'

type LoaderType = 'spinner' | 'bar' | 'dots' | 'skeleton'

interface LoadingWrapperProps {
  /** The state that determines if the loading UI should be shown. */
  isLoading: boolean
  /** The content to be rendered once loading is complete. */
  children: ReactNode
  /** The type of visual loader to display. */
  loaderType?: LoaderType
  /** Tailwind CSS classes for the loader container. */
  containerClassName?: string
  /** Tailwind CSS classes for the actual loading element (spinner/bar). */
  loaderClassName?: string
  /** Optional message to display next to the loader. */
  loadingMessage?: string
}

interface SpinnerProps {
  className?: string
}

const Spinner: React.FC<SpinnerProps> = ({ className = 'w-6 h-6' }) => (
  <div
    className={`animate-spin rounded-full border-4 border-t-4 border-gray-200 border-t-indigo-500 ${className}`}
  ></div>
)

interface LoadingBarProps {
  className?: string
}

const LoadingBar: React.FC<LoadingBarProps> = ({ className = 'h-1.5' }) => (
  <div className={`w-full rounded-full bg-gray-200 ${className}`}>
    <div
      className='animate-progress h-full rounded-full bg-indigo-500'
      style={{ width: '80%' }} // Simple pulsing effect (can be CSS animation for endless loop)
    ></div>
  </div>
)

const renderLoader = (type: LoaderType, className?: string) => {
  switch (type) {
    case 'spinner':
      return <Spinner className={className} />
    case 'bar':
      return <LoadingBar className={className} />
    case 'dots':
      // A simple dots loader example
      return (
        <div className={`flex space-x-1 ${className}`}>
          <div className='h-2 w-2 animate-bounce rounded-full bg-indigo-500'></div>
          <div className='h-2 w-2 animate-bounce rounded-full bg-indigo-500 delay-150'></div>
          <div className='h-2 w-2 animate-bounce rounded-full bg-indigo-500 delay-300'></div>
        </div>
      )
    case 'skeleton':
      // A simple block skeleton
      return (
        <div
          className={`h-20 w-full animate-pulse rounded-lg bg-gray-200 ${className}`}
        ></div>
      )
    default:
      return <Spinner className={className} />
  }
}

const Loading = ({
  isLoading,
  children,
  loaderType = 'spinner', // Default to spinner
  containerClassName = 'min-h-[200px] flex flex-col items-center justify-center p-8',
  loaderClassName,
  loadingMessage
}: LoadingWrapperProps) => {
  if (isLoading) {
    return (
      <div className={`w-full ${containerClassName}`}>
        {renderLoader(loaderType, loaderClassName)}
        {loadingMessage && (
          <p className='mt-4 text-sm font-medium text-gray-600'>
            {loadingMessage}
          </p>
        )}
      </div>
    )
  }

  // Once loading is false, render the children
  return <>{children}</>
}

export default Loading
