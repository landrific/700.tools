"use client";
import Image from "next/image";
import Link from "next/link";
import React from "react";
import { Tabs, Tab } from "@nextui-org/react";
import { ScrollArea, ScrollBar } from "@/components/ui/scroll-area"



interface Props {
    
     alltools: any[];
     mytools: any;
     
   }

export default function Alltools({ alltools, mytools}: Props) {

    const [selected, setSelected] = React.useState('all');


    const limittoolName = (toolName: string): string => {
        const words = toolName.split(' ');
        if (words.length > 3) {
          return words.slice(0, 3).join(' ') + '...';
        }
        return toolName;
      };

      const handleSelectionChange = (key: any) => {
        setSelected(key);
      };

      const counttoolsByColumn = (columnName: string, columnValue: boolean) => {
        
        return alltools.filter((tool) => tool[columnName] === columnValue).length;
      };
      
      const counttoolsByDate = () => {
       
          return alltools.filter((tool) => new Date(tool['paidTo']) < new Date()).length;
        
      };

      const counttoolsByReffer = (refferValue: any) => {
        return alltools.filter((tool) => tool.reffer === refferValue).length;
      };

      const counttoolsByConditions = (...conditions: [string, any][]) => {
        return alltools.filter((tool) =>
          conditions.every(([columnName, columnValue]) => tool[columnName] === columnValue)
        ).length;
      };
    
      const notAcceptedNotRejectedCount = counttoolsByConditions(['isAccepted', false], ['isRejected', false]);

      
    return (
        <>
       
       <ScrollArea className="w-full border rounded-md whitespace-nowrap">
    <div className="flex p-2 space-x-4 w-max">
      
          <figure className="rounded-md w-50 whitespace-nowrap shrink-0">
            <div className="overflow-hidden rounded-md">
            <Tabs
          aria-label="Options"
          selectedKey={selected}
          size="sm"
          
          onSelectionChange={handleSelectionChange}
        >
          <Tab key="all" title={"All (" + alltools.length + ")"} ></Tab>
          <Tab key="accepted" title={"Accepted (" + counttoolsByColumn('isAccepted', true)  + ")" }></Tab>
          <Tab key="pending" title={"Pending (" + notAcceptedNotRejectedCount  + ")" }></Tab>
          <Tab key="rejected" title={"Rejected (" + counttoolsByColumn('isRejected', true)  + ")" }></Tab>
          <Tab key="expired" title={"Expired (" + counttoolsByDate() + ")" }></Tab>
          <Tab key="promoted" title={"Promoted (" + counttoolsByColumn('isPromoted', true)  + ")" }></Tab>
          <Tab key="verified" title={"Verified ("  + counttoolsByColumn('isVerified', true)  + ")" }></Tab>
          <Tab key="paid" title={"Paid ("  + counttoolsByReffer('PAID')  + ")" }></Tab>
        </Tabs>
            </div>
          </figure>

       
    </div>
    <ScrollBar orientation="horizontal" />
  </ScrollArea>
      

        {alltools.length > 0 ? (
        alltools
          .filter((alltool) => {
            if (selected === 'all') {
              return alltool.toolUrl !== mytools?.toolUrl;
            } else if (selected === 'accepted') {
                return alltool.toolUrl !== mytools?.toolUrl && alltool.isAccepted;
              } else if (selected === 'pending') {
              return alltool.toolUrl !== mytools?.toolUrl && !alltool.isAccepted && !alltool.isRejected;
            } else if (selected === 'rejected') {
                return alltool.toolUrl !== mytools?.toolUrl && alltool.isRejected;
              } else if (selected === 'expired') {
                return alltool.toolUrl !== mytools?.toolUrl && new Date(alltool.paidTo) < new Date();
              }
               else if (selected === 'promoted') {
                return alltool.toolUrl !== mytools?.toolUrl && alltool.isPromoted;
              } else if (selected === 'verified') {
                return alltool.toolUrl !== mytools?.toolUrl && alltool.isVerified;
              } else if (selected === 'paid') {
                return alltool.toolUrl !== mytools?.toolUrl && alltool.reffer === "PAID";
              } else {
              // Adjust the condition based on the selected status
              return (
                alltool.toolUrl !== mytools?.toolUrl && 
                ((selected === 'accepted' && alltool.isAccepted) ||
                 (selected === 'pending' && !alltool.isAccepted && !alltool.isRejected))
              );
            }
          })
          .map((product: any) => (
            <>
            

<Link key={product.toolUrl} className="card-container" style={{marginTop:'10px', width:'100%'}} href={"/review/" + product.toolUrl} >
    

    <div className="products">
    <Image
      src={product.imageURL}
      alt={product.toolName}
      height={80}
      width={80}
      
    />
    <div className="card-content">
    
    <h2 className="product-title" style={{ display: 'inline-block' }}>
      {limittoolName(product.toolName)} 
      {product.isPromoted || product.isVerified ? <Image src={"/verified.png"} style={{minHeight: "5px", margin:'3px', display:'inline'}} alt='' width={20} height={20} />
     : "" } </h2>
  
      <p className="product-slogan">{product.slogan}</p>

      <span style={{
          backgroundColor: getStatusColor(new Date(product.paidTo) < new Date() ? 'Expired' : (product.isAccepted ? 'Accepted' : (product.isRejected ? 'Rejected' : 'In Review'))),
          fontWeight: "18px",
          width: 'fit-content',
          color:'black',
          padding: '2px 15px 2px 15px',
          borderRadius: '50px',
        }}>
          {new Date(product.paidTo) < new Date() ? 'Expired' : (product.isAccepted ? 'Accepted' : (product.isRejected ? 'Rejected' : 'In Review'))}
        </span>

    </div>

    
  </div>


</Link>
</>
            ))
            ) : ''}

        </>
    )
}

function getStatusColor(status : any) {
    switch (status) {
      case 'Accepted':
        return '#8be54d';
      case 'Rejected':
        return 'red';
      case 'In Review':
        return 'orange';
        case 'Expired':
        return '#b6b713';
      default:
        return 'black'; // Default color for other statuses
    }
  }