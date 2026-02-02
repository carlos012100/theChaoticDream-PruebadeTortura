import React, { useEffect } from 'react'
import { usePlayerStore } from './userStore/gameStore'
import KingdomClanCard from './components/kingdomClans'

function App() {
  const kingdomClans = usePlayerStore(state => state.kingdomClans)
  const setKingdomClans = usePlayerStore(state => state.SetKingdomClans)

  const kingDomGold = 300

  let component = <></>

  useEffect(() => {
    const clansData = [
      { id: "1", name: "Black Wolf Clan", members: 97, gold: 130, affinity: 70 },
      { id: "2", name: "Red Raven Clan", members: 85, gold: 115, affinity: 55 },
      { id: "3", name: "Clan of Sadness", members: 62, gold: 67, affinity: 45 },
      { id: "4", name: "Golden Deer Clan", members: 31, gold: 38, affinity: 20 }
    ]
    setKingdomClans(clansData)
  }, [setKingdomClans])

  const activeClans = kingdomClans.length

  const affinityAverage =
    activeClans === 0
      ? 0
      : kingdomClans.reduce((sum, clan) => sum + clan.affinity, 0) / activeClans

  const handleButton1 = () => {
    console.log("Button 1 clicked")
  }

  const handleButton2 = () => {
    console.log("Button 2 clicked")
  }

  const handleButton3 = () => {
    console.log("Button 3 clicked")
  }

  function getStyles() {

    const eventLog: React.CSSProperties = {
      width: '1048px',
      minHeight: '120px',
      border: '2px solid #333',
      borderRadius: '6px',
      backgroundColor: '#eee',
      padding: '12px',
      overflowY: 'auto',
      fontSize: '14px'
    }
    const page: React.CSSProperties = {
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      gap: '24px',
      paddingTop: '20px'
    }

    const topRow: React.CSSProperties = {
      display: 'flex',
      gap: '24px'
    }

    const header: React.CSSProperties = {
      width: '500px',
      height: '250px',
      display: 'flex',
      flexDirection: 'column',
      justifyContent: 'center',
      alignItems: 'center',
      border: '2px solid #333',
      borderRadius: '6px',
      padding: '16px',
      backgroundColor: '#f5f5f5'
    }

    const buttonRow: React.CSSProperties = {
      display: "flex",
      gap: "8px",
      marginBottom: "8px",
    }

    const clanGrid: React.CSSProperties = {
      display: 'grid',
      gridTemplateColumns: 'repeat(2, 1fr)',
      gap: '24px',
      width: '1048px' // matches 2 headers + gap
    }

    return { page, topRow, header, buttonRow, clanGrid, eventLog }
  }


  const styles = getStyles()

  return (
    <div style={styles.page}>

      <div style={styles.topRow}>
        <div style={styles.header}>
          <h2>Kingdom Status</h2>
          <ul>
            <li>KingDom Gold: {kingDomGold}</li>
            <li>Active Clans: {activeClans}</li>
            <li>Affinity average: {affinityAverage.toFixed(1)}</li>
          </ul>
        </div>

        <div style={styles.header}>
          <h2>Account Master</h2>

          <div style={styles.buttonRow}>
            <button onClick={handleButton1}>Collect Tax</button>
            <button onClick={handleButton2}>Apply usury(20%)</button>
            <button onClick={handleButton3}>Organize Feast</button>
          </div>

          <ul>
            <li>Active Clans: {activeClans}</li>
            <li>Feast Cost: 40 gold per clan</li>
            <li>Current Gold: {kingDomGold}</li>
          </ul>
        </div>
      </div>
      <div style={styles.clanGrid}>
        {kingdomClans.map(clan => (
          <KingdomClanCard
            key={clan.id}
            {...clan}
          />
        ))}
      </div>
      <div style={styles.eventLog}>
  <strong>Event Log</strong>
  <ul>
    <li>Black Wolf Clan collected grain.</li>
    <li>Red Raven Clan affinity decreased.</li>
    <li>Golden Deer Clan is unhappy.</li>
  </ul>
</div>

    </div>
  )

}

export default App
