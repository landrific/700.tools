"use client"

import React from "react";
import {Modal, ModalContent, ModalHeader, ModalBody, ModalFooter, Button, useDisclosure} from "@nextui-org/react";
import { SignUpFormReact } from "@/components/newsletter";

export default function Newslett() {
    const { isOpen, onOpen, onClose } = useDisclosure();

  return (
    <>
      <Button radius="full" onPress={onOpen}>Open Modal</Button>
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
