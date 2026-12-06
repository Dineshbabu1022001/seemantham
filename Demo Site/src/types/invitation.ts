export interface InvitationConfig {
  meta: {
    title: string
    description: string
    theme: string
    loaderText: string
  }
  theme: Record<string, string>
  audio: { src: string; enabled: boolean }
  cover: {
    label: string
    heading: string
    hosts: string[]
    buttonText: string
    scrollCue: string
    image: { src: string; alt: string }
  }
  welcome: {
    label: string
    hosts: string[]
    inviteLine: string
    eventName: string
    tagline: string
    nextLink: { text: string; href: string }
    background: string
    coupleImage: { src: string; alt: string }
  }
  details: {
    label: string
    date: { day: string; month: string; weekday: string; year: string }
    time: string
    venue: { prefix: string; name: string; location: string }
    actions: {
      map: { label: string; href: string }
      calendar: { label: string; href: string }
    }
    background: string
  }
  blessing: {
    label: string
    heading: string
    body: string
    traditions: { icon: string; text: string }[]
    background: string
  }
  gallery: {
    label: string
    heading: string
    subheading: string
    nextLink: { text: string; href: string }
    photos: { src: string; alt: string; className: string }[]
  }
  thanks: {
    label: string
    heading: string
    message: string
    hosts: string[]
    footerLine: string
    background: string
  }
}