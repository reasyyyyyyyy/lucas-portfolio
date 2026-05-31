'use client'
import { PhotoStack } from './objects/PhotoStack'
import { Sketchbook } from './objects/Sketchbook'
import { NoteCard } from './objects/NoteCard'
import { SceneProps } from './objects/Props'

export function MatObjects() {
  return (
    <>
      <PhotoStack />
      <Sketchbook />
      <NoteCard />
      <SceneProps />
    </>
  )
}
