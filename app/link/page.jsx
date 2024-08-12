'use client'

import React, { useState } from 'react';
import { Input, Button, Container, Text, Spacer } from '@nextui-org/react';

const ProductHubLinkPage = () => {
  const [link, setLink] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = () => {
    if (!link.trim()) {
      setError('Please enter a link.');
      return;
    }
    setError('');
    window.location.href = `https://700.tools/fetch?url=${encodeURIComponent(link)}`;
  };

  return (
    <Container
      display="flex"
      direction="column"
      alignItems="center"
      justify="center"
      css={{ height: '100vh', textAlign: 'center' }}
    >
      <Text h1>Enter ProductHub Link</Text>
      <Spacer y={1} />
      <Input
        clearable
        underlined
        placeholder="Enter ProductHub Link"
        value={link}
        onChange={(e) => setLink(e.target.value)}
        css={{ width: '100%', maxWidth: '400px' }}
      />
      <Spacer y={1} />
      <Button auto onClick={handleSubmit} color="primary">
        Submit
      </Button>
      {error && <Text color="error" css={{ marginTop: '10px' }}>{error}</Text>}
    </Container>
  );
};

export default ProductHubLinkPage;
