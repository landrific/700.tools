'use client';

import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { toast } from 'react-hot-toast'; // Ensure you have this dependency for toast notifications
import { Button } from '@nextui-org/react';

import { useSearchParams } from 'next/navigation';
import { useRouter } from "next/navigation";

// Function to fetch the HTML content using AllOrigins API
async function fetchHtmlContent(url) {
  const apiUrl = `https://api.allorigins.win/get?url=${encodeURIComponent(url)}`;
  const response = await fetch(apiUrl);

  if (!response.ok) {
    throw new Error('Failed to fetch HTML');
  }

  const data = await response.json();
  return data.contents; // `contents` contains the fetched HTML content in an escaped format
}

// Function to extract the Tool Name from the <h1> tag
function extractToolName(html) {
  const regex = /<h1 class="[^"]*text-18 sm:text-32[^"]*font-bold text-dark-gray">([^<]+)<\/h1>/;
  const match = html.match(regex);

  return match ? match[1] : 'Tool Name not found';
}

// Function to extract the slogan from the <div> tag
function extractSlogan(html) {
  const regex = /<div class="text-18 font-normal text-light-gray">([^<]+)<\/div>/;
  const match = html.match(regex);

  return match ? match[1] : 'Slogan not found';
}

// Function to extract the image URL up to the first `?auto=compress`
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

// Function to extract the website URL from the JSON-like data
function extractWebsiteUrl(html) {
  const regex = /"websiteUrl":"(https:\/\/[^"]+)"/;
  const match = html.match(regex);

  return match ? match[1] : 'Website URL not found';
}

// Function to extract the description from the JSON-like data
function extractDescription(html) {
  const regex = /"description":"([^"]+)"/;
  const match = html.match(regex);

  return match ? match[1] : 'Description not found';
}

// Main component that displays the extracted data
const FetchData = () => {
  const searchParams = useSearchParams();
  const url = searchParams.get('url') || 'https://example.com';
  
  // State hooks
  const [htmlContent, setHtmlContent] = useState('');
  const [toolName, setToolName] = useState('');
  const [toolUrl, setToolUrl] = useState('');
  const [imageURL, setImageURL] = useState('');
  const [website, setWebsite] = useState('');
  const [slogan, setSlogan] = useState('');
  const [description, setDescription] = useState('');
  const [twitter, setTwitter] = useState('');
  const [plans, setPlans] = useState('');
  const [Owner, setOwner] = useState('');
  const [isLoad, setIsLoad] = useState(false);

  // Fetch and process HTML content on component mount
  useEffect(() => {
    const fetchData = async () => {
      try {
        const content = await fetchHtmlContent(url);
        setHtmlContent(content);
        
        // Extract the tool name and slogan using the updated functions
        const extractedToolName = extractToolName(content);
        setToolName(extractedToolName);
        setToolUrl(
          extractedToolName
            .toLowerCase()
            .replace(/[^a-z0-9]+/g, '-')
            .replace(/^-+|-+$/g, '')
        );

        setSlogan(extractSlogan(content));
        setImageURL(extractImageUrl(content));
        
        const web = extractWebsiteUrl(content).replace(/^https?:\/\//, '');
        setWebsite(web);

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
  // Handle form submission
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
      Owner: Owner || null,
    };

    try {
      const res = await axios.post("/api/free", Tool);

      if (res.data.error) {
        toast.error(res.data.error);
      } else {
        toast.success("Tool created successfully.");
        router.push("/review/" + toolUrl);
      }
    } catch (error) {
      toast.error("Uh, Error Please Try Again.");
      console.log(error);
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
          <input type="text" value={Owner} onChange={handleChange('Owner')} />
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
}

export default FetchData;
