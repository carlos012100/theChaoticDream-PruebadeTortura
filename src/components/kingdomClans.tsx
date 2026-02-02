import React, {useState} from 'react'

type Clan = {
    id: string
    name: string
    members: number
    gold: number
    affinity: number
}

export default function KingdomClanCard({ name, members, gold, affinity }: Clan) {

  const isAffinityBad = affinity <= 30

  const handleButton = () => {
    console.log("Collect Grain clicked")
  }

  const handleButton2 = () => {
    console.log("Leave Kingdom clicked")
  }

  return (
    <div>
      <h3>{name}</h3>

      <ul>
        <li>Members: {members}</li>
        <li>Gold: {gold}</li>
        <li>Affinity: {affinity}</li>
      </ul>

      <p>
        <button onClick={handleButton}>Collect Grain</button>
      </p>

      {isAffinityBad && (
        <p>
          <button onClick={handleButton2}>Leave Kingdom</button>
        </p>
      )}
    </div>
  )
}

