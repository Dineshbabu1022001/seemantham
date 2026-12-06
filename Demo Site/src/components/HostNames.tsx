type Props = {
  hosts: string[]
  stacked?: boolean
}

export function HostNames({ hosts, stacked }: Props) {
  if (stacked) {
    return (
      <>
        {hosts[0]}
        <em>&amp;</em>
        {hosts[1]}
      </>
    )
  }
  return (
  <p>
      {hosts[0]} <em>&amp;</em> {hosts[1]}
    </p>
  )
}