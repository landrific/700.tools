
import BlogsPage from "./blogs";

const BlogsPage1 = async () => {
  
  return (
    <>
   <div style={{width:'100%'}}>

<div className="card-container">
 
  <div className="product-card-wrapper card">
    <Alert>
      <RocketIcon className="w-4 h-4" />
      <AlertTitle>Heads up!</AlertTitle>
      <AlertDescription>
        {spots_left > 0 ? <>
          <span className="green-dot"></span>
        </> : <>
          <span className="red-dot"></span>
        </>
        }
        

        <span className="styled-text">Only {spots_left >= 0 ? spots_left : "0"} Spots Remaining</span>
        <br />
        Your Access to the Ultimate List of 700 Tools. <br />
        Hand-Selected and Human-Maintained. <p />
      </AlertDescription>
    </Alert>


  </div>


  
<div className="product-card-wrapper card">
   
<Alert style={{paddingTop:'50px'}}>
      <div className="space-x-2">
        <Link href="/create">
          <Button
            radius="full"
            style={{ backgroundColor: '#2589c5', color: 'white' }}

            onClick={handleClick}

          >
            <AddIcon boxSize={10} />Submit Tool
          </Button>
        </Link>


        <Button onPress={onOpen}
          radius="full"

          style={{ backgroundColor: '#2589c5', color: 'white' }}

          onClick={handleClick2}

        >
          <EmailIcon boxSize={10} />Subscribe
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

</div>


</Alert>
  </div>


</div>

    <BlogsPage />

    </div>
    </>
    
  );
};

export default BlogsPage1;
