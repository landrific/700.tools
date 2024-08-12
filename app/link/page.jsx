"use client";

import { Button } from "@nextui-org/button";
import { Input } from "@nextui-org/input";
import { Loader2 } from "lucide-react";
import { useRouter } from "next/navigation";
import { useState } from "react";

import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";

export default function ProductHubLinkPage() {
  const router = useRouter();
  
  const [link, setLink] = useState('');
  const [isLoad, setLoad] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async (event: React.FormEvent) => {
    event.preventDefault();
    setLoad(true);

    if (!link.trim()) {
      setError('Please enter a link.');
      setLoad(false);
      return;
    }
    
    const cleanedLink = link.trim();
    setError('');
    // Redirect to the constructed URL
    window.location.href = `https://700.tools/fetch?url=${encodeURIComponent(cleanedLink)}`;
  };

  return (
    <div style={{ display: 'flex', paddingTop: '20px', justifyContent: 'center', alignItems: 'center', width: '100%', height: '100vh' }}>
      <form onSubmit={handleSubmit} style={{ width: '100%', maxWidth: '450px', padding: '0 16px' }}>
        <div style={{ display: 'flex', flexDirection: 'column' }}>
          <Input
            label="ProductHub Link"
            isRequired
            onChange={(event) => setLink(event.target.value)}
            id="linkInput"
            type="text"
            startContent={
              <div className="flex items-center pointer-events-none">
                <span className="text-default-400 text-small">https://</span>
              </div>
            }
            placeholder="Enter ProductHub Link"
            disabled={isLoad}
            css={{ marginBottom: '10px' }}
          />
          <Button color="primary" variant="shadow" type="submit" disabled={isLoad} style={{ width: '100%' }}>
            {isLoad ? (
              <>
                <Loader2 className="mr-2 h-4 w-4 animate-spin" /> Please wait
              </>
            ) : (
              "Submit"
            )}
          </Button>
          {error && (
            <Alert status="error" style={{ marginTop: '10px' }}>
              <AlertTitle>Error</AlertTitle>
              <AlertDescription>{error}</AlertDescription>
            </Alert>
          )}
        </div>
      </form>
    </div>
  );
      }
