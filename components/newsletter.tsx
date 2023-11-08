"use client";
  
import React from "react";


import { useState } from "react";
import {Modal, ModalContent, ModalHeader, ModalBody, ModalFooter, Input, useDisclosure, Button} from "@nextui-org/react";

import { Link } from "@nextui-org/react";
import {MailIcon} from './MailIcon';

const INIT = "INIT";
const SUBMITTING = "SUBMITTING";
const ERROR = "ERROR";
const SUCCESS = "SUCCESS";
const formStates = [INIT, SUBMITTING, ERROR, SUCCESS] as const;
const formStyles = {
  "id": "clmwt7gru007vld0pt8zj6p71",
  "name": "Default",
  "formStyle": "buttonBelow",
  "placeholderText": "you@example.com",
  "formFont": "Inter",
  "formFontColor": "#000000",
  "formFontSizePx": 14,
  "buttonText": "Subscribe",
  "buttonFont": "Inter",
  "buttonFontColor": "#ffffff",
  "buttonColor": "#6432ce",
  "buttonFontSizePx": 14,
  "successMessage": "Thanks! We'll be in touch!",
  "successFont": "Inter",
  "successFontColor": "#000000",
  "successFontSizePx": 14,
  "userGroup": ""
}

import {
  Alert,
  AlertDescription,
  AlertTitle,
} from "@/components/ui/alert"
import { RocketIcon, EnvelopeClosedIcon, EnvelopeOpenIcon } from "@radix-ui/react-icons"

const domain = "app.loops.so"

export function SignUpFormReact() {
  const [email, setEmail] = useState("");
  const [formState, setFormState] = useState<typeof formStates[number]>(INIT);
  const [errorMessage, setErrorMessage] = useState("");
  const [Loading, setLoading] = useState(false);
  const resetForm = () => {
    setEmail("");
    setFormState(INIT);
    setErrorMessage("");
  };

  /**
   * Rate limit the number of submissions allowed
   * @returns {boolean} true if the form has been successfully submitted in the past minute
   */
  const hasRecentSubmission = () => {
    const time = new Date();
    const timestamp = time.valueOf();
    const previousTimestamp = localStorage.getItem("loops-form-timestamp");

    // Indicate if the last sign up was less than a minute ago
    if (
      previousTimestamp &&
      Number(previousTimestamp) + 5 * 1000 > timestamp
    ) {
      setFormState(ERROR);
      setErrorMessage("Too many signups, please try again in a little while");
      return true;
    }

    localStorage.setItem("loops-form-timestamp", timestamp.toString());
    return false;
  };

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    // Prevent the default form submission
    event.preventDefault();

    // boundary conditions for submission
    if (formState !== INIT) return;
    if (!isValidEmail(email)) {
      setFormState(ERROR);
      setErrorMessage("Please enter a valid email");
      return;
    }
    if (hasRecentSubmission()) return;
    setLoading(true);
    setFormState(SUBMITTING);

    // build body
    const formBody = `userGroup=${encodeURIComponent(
      formStyles.userGroup
    )}&email=${encodeURIComponent(email)}`;

    // API request to add user to newsletter
    fetch(`https://${domain}/api/newsletter-form/${formStyles.id}`, {
      method: "POST",
      body: formBody,
      headers: {
        "Content-Type": "application/x-www-form-urlencoded",
      },
    })
      .then((res: any) => [res.ok, res.json(), res])
      .then(([ok, dataPromise, res]) => {
        if (ok) {
          resetForm();
          setFormState(SUCCESS);
        } else {
          dataPromise.then((data: any) => {
            setFormState(ERROR);
            setErrorMessage(data.message || res.statusText);
            localStorage.setItem("loops-form-timestamp", "");
          });
        }
      })
      .catch((error) => {
        setFormState(ERROR);
        // check for cloudflare error
        if (error.message === "Failed to fetch") {
          setErrorMessage("Too many signups, please try again in a little while");
        } else if (error.message) {
          setErrorMessage(error.message);
        }
        localStorage.setItem("loops-form-timestamp", "");
      });
  };

  const isInline = formStyles.formStyle === "inline";

  const [value, setValue] = React.useState("");

  const validateEmail = (value: any) => value.match(/^[A-Z0-9._%+-]+@[A-Z0-9.-]+.[A-Z]{2,4}$/i);

  const isInvalid = React.useMemo(() => {
    if (value === "") return false;

    return validateEmail(value) ? false : true;
  }, [value]);
  
  switch (formState) {
    case SUCCESS:
      return (
        <>
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            width: "100%",
            paddingTop: '40px',
          }}
        >
         
          
          <Alert style={{width: '400px'}}>
      <EnvelopeOpenIcon className="w-4 h-4" />
      <AlertTitle>Thank you for subscribing!</AlertTitle>
      <AlertDescription>
      
      <span className="styled-text">You are now part of our newsletter community.</span>
      <br/>
      Expect great updates in your inbox soon.
      </AlertDescription>
    </Alert>

        </div>
        
      </>
      );
    case ERROR:
      return (
        <>
          <SignUpFormError />
          <BackButton />
        </>
      );
    default:
       
      return (
        <>
          <form
            onSubmit={handleSubmit}
            style={{
              display: "flex",
              flexDirection: isInline ? "row" : "column",
              alignItems: "center",
              justifyContent: "center",
              width: "100%",
              paddingTop: '40px',
            }}
          >
            <Input
                  autoFocus
                  startContent={
                    <MailIcon className="text-2xl pointer-events-none mb8 text-default-400 shrink-0" />
                  }
                  label="Email"
                  labelPlacement="outside"
                  type="text"
              name="email"
                  placeholder="Enter your email"
                  variant="bordered" value={email}
                  isInvalid={isInvalid}
                  color={isInvalid ? "danger" : "success"}
                  errorMessage={isInvalid && "Please enter a valid email"}
                  onValueChange={setValue}
                  onChange={(e) => setEmail(e.target.value)}
                  isRequired
                  width={100}
 
                />

           
            <SignUpFormButton />
          </form>
        </>
      );
  }

  function SignUpFormError() {
    return (
      <div
        style={{
          alignItems: "center",
          justifyContent: "center",
          width: "100%",
          paddingTop: '40px',
        }}
      >
        <p
          style={{
            fontFamily: "Inter, sans-serif",
            color: "rgb(185, 28, 28)",
            fontSize: "14px",
          }}
        >
          {errorMessage || "Oops! Something went wrong, please try again"}
        </p>
      </div>
    );
  }

  function BackButton() {
    const [isHovered, setIsHovered] = useState(false);

    return (
      <button
        style={{
          color: "#6b7280",
          font: "14px, Inter, sans-serif",
          margin: "10px auto",
          textAlign: "center",
          background: "transparent",
          border: "none",
          cursor: "pointer",
          paddingTop: '40px',
          textDecoration: isHovered ? "underline" : "none",
        }}
        onMouseOut={() => setIsHovered(false)}
        onMouseOver={() => setIsHovered(true)}
        onClick={resetForm}
      >
        &larr; Back
      </button>
    );
  }

  function SignUpFormButton({ props }: any) {
    return (
      <>
        <Button
          isLoading={Loading}
          type="submit"
          disabled={isInvalid}
          style={{
            background: isInvalid ? "gray" : formStyles.buttonColor,
            fontSize: `${formStyles.buttonFontSizePx}px`,
            color: formStyles.buttonFontColor,
            fontFamily: `'${formStyles.buttonFont}', sans-serif`,
            width: isInline ? "100%" : "100%",
            marginTop: "10px",
            whiteSpace: isInline ? "nowrap" : "normal",
            height: "38px",
            alignItems: "center",
            justifyContent: "center",
            flexDirection: "row",
            padding: "9px 17px",
            boxShadow: "0px 1px 2px rgba(0, 0, 0, 0.05)",
            borderRadius: "6px",
            textAlign: "center",
            fontStyle: "normal",
            fontWeight: 500,
            lineHeight: "20px",
            border: "none",
            cursor: isInvalid ? "not-allowed" : "pointer",
          }}
        >
          {formState === SUBMITTING ? "Please wait..." : formStyles.buttonText}
        </Button>

        
      </>
    );
  }
  
}

function isValidEmail(email: any) {
  return /.+@.+/.test(email);
}
