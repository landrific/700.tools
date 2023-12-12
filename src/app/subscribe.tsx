"use client"

import React from "react";
import {Modal, ModalContent, ModalHeader, ModalBody, ModalFooter, Button, useDisclosure} from "@nextui-org/react";
import { SignUpFormReact } from "@/src/components/newsletter";

import { Mails } from "lucide-react";
export default function Newslett() {
    const { isOpen, onOpen, onClose } = useDisclosure();

  return (
    <>
      <Button onPress={onOpen}
                  radius="full"
                  style={{width:'100%'}}
                >
                  <Mails />Subscribe
                </Button>
      <Modal
                backdrop="blur" isOpen={isOpen} onClose={onClose}
                placement="top-center"
              >
                <ModalContent>
                  {(onClose) => (
                    <>
                      <ModalHeader>Discover More, Subscribe Now</ModalHeader>
                      <ModalBody style={{ marginBottom: '10px' }}>

                        <SignUpFormReact />
                      </ModalBody>

                    </>
                  )}
                </ModalContent>
              </Modal>
    </>
  );
}
