
import Link from 'next/link'

export default function Home() {
  return (
    <div style={{fontFamily:'Arial',padding:40,textAlign:'center'}}>
      <h1>SERU Practice Exam</h1>
      <p>300 Question Test</p>
      <Link href="/exam">
        <button style={{padding:'12px 24px',fontSize:18,cursor:'pointer'}}>
          Start Exam
        </button>
      </Link>
    </div>
  )
}
