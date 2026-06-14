'use client'

import { useEffect } from 'react'
import { supabase } from '../../lib/supabase'

export default function TestPage() {
  useEffect(() => {
    async function getSubjects() {
      const { data, error } = await supabase
        .from('subjects')
        .select('*')

      console.log('Data:', data)
      console.log('Error:', error)
    }

    getSubjects()
  }, [])

  return (
    <div>
      <h1>Supabase Connection Test</h1>
    </div>
  )
}