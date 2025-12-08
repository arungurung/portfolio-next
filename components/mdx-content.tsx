import { MDXRemote, type MDXRemoteProps } from 'next-mdx-remote/rsc'
import type { JSX } from 'react'
import { highlight } from 'sugar-high'

const Code = ({ children, ...props }: any) => {
  const codeHTML = highlight(children)
  // biome-ignore lint/security/noDangerouslySetInnerHtml: <>
  return <code dangerouslySetInnerHTML={{ __html: codeHTML }} {...props} />
}

const components = {
  code: Code
}

const MDXContent = (props: JSX.IntrinsicAttributes & MDXRemoteProps) => {
  return (
    <MDXRemote
      {...props}
      components={{ ...components, ...(props.components || {}) }}
    />
  )
}

export default MDXContent
