"use client";

import prisma from "@/lib/prisma";
import { useState, useEffect } from "react";

interface Props {
  tools: any[];
}


export default function Home({ tools }: Props) {
  

  const formatDate = (dateString: any) => {
    const date = new Date(dateString);
    return date.toLocaleDateString(); // Adjust format as needed
  };

  const downloadCsv = () => {
    const csvContent = "data:text/csv;charset=utf-8," +
      tools.map((tool) => Object.values(tool).join(",")).join("\n");

    const encodedUri = encodeURI(csvContent);
    const link = document.createElement("a");
    link.setAttribute("href", encodedUri);
    link.setAttribute("download", "tools_data.csv");
    document.body.appendChild(link); // Required for Firefox
    link.click();
  };

  

  return (
    <div>
      <button onClick={downloadCsv}>Download All Table Data as CSV</button>
      <table>
        <thead>
          <tr>
          <th>ID</th>
            <th>Owner</th>
            <th>Tool Name</th>
            <th>Tool URL</th>
            <th>Views</th>
            <th>Clicks</th>
            <th>Slogan</th>
            <th>Image URL</th>
            <th>Logos</th>
            <th>Description</th>
            <th>Twitter</th>
            <th>Plans</th>
            <th>Website</th>
            <th>Category</th>
            <th>Referral</th>
            <th>Accepted By</th>
            <th>Verified</th>
            <th>Promoted</th>
            <th>Ends Promoted</th>
            <th>Accepted</th>
            <th>Rejected</th>
            <th>Paid To</th>
            <th>Created At</th>
            <th>Updated At</th>
          </tr>
        </thead>
        <tbody>
        {tools.map((tool) => (
            <tr key={tool.id}>
              <td>{tool.id}</td>
              <td>{tool.Owner}</td>
              <td>{tool.toolName}</td>
              <td>{tool.toolUrl}</td>
              <td>{tool.views}</td>
              <td>{tool.Clicks}</td>
              <td>{tool.slogan}</td>
              <td>{tool.imageURL}</td>
              <td>{tool.logos}</td>
              <td>{tool.description}</td>
              <td>{tool.twitter}</td>
              <td>{tool.plans}</td>
              <td>{tool.website}</td>
              <td>{tool.category}</td>
              <td>{tool.reffer}</td>
              <td>{tool.acceptedBy}</td>
              <td>{tool.isVerified ? 'Yes' : 'No'}</td>
              <td>{tool.isPromoted ? 'Yes' : 'No'}</td>
              <td>{formatDate(tool.endsPromoted)}</td>
              <td>{tool.isAccepted ? 'Yes' : 'No'}</td>
              <td>{tool.isRejected ? 'Yes' : 'No'}</td>
              <td>{formatDate(tool.paidTo)}</td>
              <td>{formatDate(tool.createdAt)}</td>
              <td>{formatDate(tool.updatedAt)}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
