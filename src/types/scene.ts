export type { ViewName, CameraState } from '@/lib/cameraPositions'

export interface Project {
  slug:        string
  title:       string
  year:        number
  type:        string
  tags:        string[]
  thumb:       string
  cover?:      string
  description: string
  links?:      { label: string; url: string }[]
  gridSpan:    4 | 5 | 6 | 7 | 8
}

export interface Profile {
  name:     string
  role:     string
  email:    string
  location: string
  bio:      string
  socials:  { label: string; url: string }[]
  spec:     { label: string; value: string }[]
}
