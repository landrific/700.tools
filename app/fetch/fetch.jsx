'use client';

import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { toast } from 'react-hot-toast';
import { Button } from '@nextui-org/react';
import { useSearchParams } from 'next/navigation';
import { useRouter } from 'next/navigation';

// Function to fetch the HTML content using AllOrigins API
async function fetchHtmlContent(url) {
  const apiUrl = `https://api.allorigins.win/get?url=${encodeURIComponent(url)}`;
  const response = await fetch(apiUrl);

  if (!response.ok) throw new Error('Failed to fetch HTML');
  
  const data = await response.json();
  return data.contents;
}

// Updated extraction functions
function extractToolName(html) {
  const regex = /<title>([^-]+) - /;
  const match = html.match(regex);
  return match ? match[1].trim() : 'Tool Name not found';
}

function extractSlogan(html) {
  const regex = /- (.+?)(?: \| Product Hunt)?<\/title>/;
  const match = html.match(regex);
  return match ? match[1].trim() : 'Slogan not found';
}

function extractImageUrl(html) {
  const regex = /<img [^>]*srcSet="([^"]*)/;
  const match = html.match(regex);
  if (match) {
    const url = match[1];
    const endIndex = url.indexOf('?auto=compress');
    return endIndex !== -1 ? url.substring(0, endIndex) : url;
  }
  return 'Image URL not found';
}

function extractWebsiteUrl(html) {
  const regex = /"websiteUrl":"(https:\/\/[^"]+)"/;
  const match = html.match(regex);
  return match ? match[1] : 'Website URL not found';
}

function extractDescription(html) {
  const regex = /"description":"([^"]+)"/;
  const match = html.match(regex);
  return match ? match[1] : 'Description not found';
}

const FetchData = () => {
  const searchParams = useSearchParams();
  const url = searchParams.get('url') || 'https://example.com';
  
  const [htmlContent, setHtmlContent] = useState('');
  const [toolName, setToolName] = useState('');
  const [toolUrl, setToolUrl] = useState('');
  const [imageURL, setImageURL] = useState('');
  const [website, setWebsite] = useState('');
  const [slogan, setSlogan] = useState('');
  const [description, setDescription] = useState('');
  const [twitter, setTwitter] = useState('');
  const [plans, setPlans] = useState('');
  const [owner, setOwner] = useState('');
  const [isLoad, setIsLoad] = useState(false);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const content = await fetchHtmlContent(url);
        setHtmlContent(content);
        setToolName(extractToolName(content));
        setToolUrl(
          extractToolName(content)
            .toLowerCase()
            .replace(/[^a-z0-9]+/g, '-')
            .replace(/^-+|-+$/g, '')
        );
        setSlogan(extractSlogan(content));
        setImageURL(extractImageUrl(content));
        setWebsite(extractWebsiteUrl(content).replace(/^https?:\/\//, ''));
        setDescription(extractDescription(content));
      } catch (error) {
        console.error('Error fetching or processing HTML:', error);
      }
    };
    fetchData();
  }, [url]);

  const handleChange = (name) => (e) => {
    const { value } = e.target;

    const formattedValue = {
      Owner: value,
      toolName: value.trim(),
      slogan: value,
      website: value.replace(/^https?:\/\//, ''),
      description: value,
      twitter: value.replace(/^(https?:\/\/|www\.)|(twitter\.com|x\.com)\//g, '').replace(/@/g, ''),
      imageURL: value,
    };

    const updateState = {
      Owner: setOwner,
      toolName: setToolName,
      slogan: setSlogan,
      website: setWebsite,
      description: setDescription,
      twitter: setTwitter,
      imageURL: setImageURL,
    };

    updateState[name](formattedValue[name]);

    if (name === 'toolName') {
      setToolUrl(
        formattedValue.toolName
          .toLowerCase()
          .replace(/[^a-z0-9]+/g, '-')
          .replace(/^-+|-+$/g, '')
      );
    }
  };

  const router = useRouter();
  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsLoad(true);

    const Tool = {
      toolName,
      toolUrl,
      slogan,
      imageURL,
      description,
      website,
      twitter,
      plans,
      Owner: owner || null,
    };

    try {
      const res = await axios.post("/api/free", Tool);
      if (res.data.error) {
        toast.error(res.data.error);
      } else {
        toast.success("Tool created successfully.");
        router.push(`/review/${toolUrl}`);
      }
    } catch (error) {
      toast.error("Uh, Error Please Try Again.");
      console.error(error);
    } finally {
      setIsLoad(false);
    }
  };

  return (
    <div>
      <form onSubmit={handleSubmit}>
        <label>
          Tool Name:
          <input type="text" value={toolName} onChange={handleChange('toolName')} />
        </label>
        <br />
        <label>
          Slogan:
          <input type="text" value={slogan} onChange={handleChange('slogan')} />
        </label>
        <br />
        <label>
          Website URL:
          <input type="text" value={website} onChange={handleChange('website')} />
        </label>
        <br />
        <label>
          Description:
          <input type="text" value={description} onChange={handleChange('description')} />
        </label>
        <br />
        <label>
          Twitter Handle:
          <input type="text" value={twitter} onChange={handleChange('twitter')} />
        </label>
        <br />
        <label>
          Plans:
          <input type="text" value={plans} onChange={handleChange('plans')} />
        </label>
        <br />
        <label>
          Owner:
          <input type="text" value={owner} onChange={handleChange('Owner')} />
        </label>
        <br />
        <label>
          Image URL:
          <input type="text" value={imageURL} onChange={handleChange('imageURL')} />
        </label>
        <br />
        <Button type="submit" variant="flat" className="bg-gradient-to-tr from-pink-500 to-yellow-500 text-white shadow-lg" disabled={isLoad}>
          {isLoad ? 'Submitting...' : 'Submit'}
        </Button>
      </form>
      {imageURL && imageURL !== 'Image URL not found' && (
        <img src={imageURL} alt="Extracted Image" />
      )}
    </div>
  );
};

export default FetchData;
