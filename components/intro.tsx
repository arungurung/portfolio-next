import Image from 'next/image'
import authorImage from '@/public/images/authors/arun.jpg'

const Intro = () => {
  return (
    <section className='flex flex-col-reverse items-start gap-x-10 gap-y-4 pb-24 md:flex-row'>
      <div className='mt-2 flex-1 md:mt-0'>
        <h1 className='title no-underline'>Hey, I&#39;m Arun.</h1>
        <p className='text-muted-foreground mt-3 font-light'>
          I&#39;m a software developer specializing in building exceptional
          digital experiences. Currently, I&#39;m focused on developing
          responsive full-stack web applications.
        </p>
      </div>
      <div className='relative'>
        <Image
          src={authorImage}
          alt='Arun Gurung'
          className='flex-1 rounded-lg grayscale'
          width={175}
          height={175}
          priority
        />
      </div>
    </section>
  )
}

export default Intro
