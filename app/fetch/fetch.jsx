'use client'


import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { toast } from 'react-hot-toast'; // Ensure you have this dependency for toast notifications
import { Button, Chip } from '@nextui-org/react';

interface FetchDataProps {
  searchParams: {
    url: string;
  };
}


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

// Function to extract the text content from the specific anchor tag
function extractAnchorText(html) {
  const regex = /<a class="text-14 font-normal text-dark-gray hover:text-blue pointer-events-none" href="\/posts\/[^"]+">([^<]+)<\/a>/;
  const match = html.match(regex);

  return match ? match[1] : 'Text not found';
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

// Function to extract the URL from the JSON-like data
function extractWebsiteUrl(html) {
  const regex = /"websiteUrl":"(https:\/\/[^"]+)"/;
  const match = html.match(regex);

  return match ? match[1] : 'Website URL not found';
}

// Function to extract the slogan from the <h2> tag
function extractSlogan(html) {
  const regex = /<h2 class="text-24 font-light text-light-gray styles_tagline__svEiR">([^<]+)<\/h2>/;
  const match = html.match(regex);

  return match ? match[1] : 'Slogan not found';
}

// Function to extract the description from the JSON-like data
function extractDescription(html) {
  const regex = /"description":"([^"]+)"/;
  const match = html.match(regex);

  return match ? match[1] : 'Description not found';
}

// Main component that displays the extracted data
const FetchData = ({ searchParams }) => {
  const url = searchParams.url || 'https://example.com'; // Default URL if none provided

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
        const extractedToolName = extractAnchorText(content);
        setToolName(extractedToolName);
        setToolUrl(extractedToolName
          .toLowerCase()
          .replace(/[^a-z0-9]+/g, '-') // Replace non-alphanumeric characters with '-'
          .replace(/^-+|-+$/g, '')); // Remove leading and trailing '-'
        setImageURL(extractImageUrl(content));
        // Remove https:// or http:// from the URL
        const web = (extractWebsiteUrl(content));
      const webst = web.replace(/^https?:\/\//, '');
      setWebsite(webst);
        
        setSlogan(extractSlogan(content));
        setDescription(extractDescription(content));
      } catch (error) {
        console.error('Error fetching or processing HTML:', error);
      }
    };

    fetchData();
  }, [url]);


const handleChange = (name) => (e) => {
  const { value } = e.target;

  switch (name) {
    case 'Owner':
      setOwner(value);
      break;
    case 'toolName':
      const trimmedName = value.trim(); // Trims leading and trailing spaces
      setToolName(trimmedName);
      const urlTool = trimmedName
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, '-') // Replace non-alphanumeric characters with '-'
        .replace(/^-+|-+$/g, ''); // Remove leading and trailing '-'
      setToolUrl(urlTool);
      break;
    case 'slogan':
      setSlogan(value);
      break;
    case 'website':
      // Remove https:// or http:// from the URL
      const webst = value.replace(/^https?:\/\//, '');
      setWebsite(webst);
      break;
    case 'description':
      setDescription(value);
      break;
    case 'twitter':
      const step1 = value.replace(/^(https?:\/\/)/, '');
      const step2 = step1.replace(/www\./, '');
      const step3 = step2.replace(/(twitter\.com|x\.com)\//g, '');
      const twtr = step3.replace(/@/g, '');
      setTwitter(twtr);
      break;
    case 'imageURL':
      setImageURL(value);
      break;
    default:
      break;
  }
};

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
      {imageURL !== 'Image URL not found' && (
        <img src={imageURL} alt="Extracted Image" />
      )}
    </div>
  );
    }
export default FetchData;
