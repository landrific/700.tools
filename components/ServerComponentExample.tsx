
import { createClient } from '@supabase/supabase-js'


const supabase = createClient("https://jegzxzbcgjwgjyldalor.supabase.co",  "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImplZ3p4emJjZ2p3Z2p5bGRhbG9yIiwicm9sZSI6ImFub24iLCJpYXQiOjE2OTk1NTE0MDMsImV4cCI6MjAxNTEyNzQwM30.bs5oMudwxsmPcDMwqzgeS5QabLHvetdX1iUggdieit8");
const ServerComponentExample = async () => {

  const { data, error } = await supabase
  .from('notes')
  .select()


  return <div>{JSON.stringify(data)}</div>
}

export default ServerComponentExample