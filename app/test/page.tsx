

import { createClient } from '@supabase/supabase-js'

// Create a single supabase client for interacting with your database
const supabase = createClient('https://jegzxzbcgjwgjyldalor.supabase.co', 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImplZ3p4emJjZ2p3Z2p5bGRhbG9yIiwicm9sZSI6ImFub24iLCJpYXQiOjE2OTk1NTE0MDMsImV4cCI6MjAxNTEyNzQwM30.bs5oMudwxsmPcDMwqzgeS5QabLHvetdX1iUggdieit8')

export default async function App() {
   


          

const { data, error } = await supabase
  .from('notes')
  .insert({ id: 1, title: 'Denmark' })

    

return (
    
    <pre> {JSON.stringify(error, null, 2)}</pre>
)
}