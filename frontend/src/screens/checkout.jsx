
import React from 'react';
import { MDBBtn, MDBCard, MDBCardBody, MDBCol, MDBIcon, MDBInput, MDBRow, MDBTypography } from 'mdb-react-ui-kit';
import Navbar from '../compontents/header';
import { useNavigate } from 'react-router-dom';




export default function CheckOut() {

const navigate = useNavigate();

  const gobackhome = () => {
    navigate('/')
  } 


  return (
    <>
    
    <Navbar />
      
     <div className="mt-5 ml-20 flex justify-between" style={{ maxWidth: '800px', height: '400px', }}>
        <MDBCol md="9" className="justify-content-center">
            <MDBCard className="card-custom pb-4">
              <MDBCardBody className="mt-0 mx-5">
                <div className="text-center mb-3 pb-2 mt-3">
                  <MDBTypography tag="h4" style={{ color: '#495057' }} >Delivery Details</MDBTypography>
                </div>

                <form className="mb-0">
                  <MDBRow className="mb-4">
                    <MDBCol>
                      <MDBInput label='Name' type='text' />
                    </MDBCol>
                    <MDBCol>
                      <MDBInput label='Email' type='text' />
                    </MDBCol>
                  </MDBRow>
                  <MDBRow className="mb-4">
                    <MDBCol>
                      <MDBInput label='City' type='text' />
                    </MDBCol>
                    <MDBCol>
                      <MDBInput label='PostalCode' type='text' />
                    </MDBCol>
                  </MDBRow>
                  <MDBRow className="mb-4">
                    <MDBCol>
                      <MDBInput label='Address Line 1' type='text' />
                    </MDBCol>
                    <MDBCol>
                      <MDBInput label='Shippment Date' type='text' />
                    </MDBCol>
                  </MDBRow>

                  <div className="float-end">
                    <MDBBtn rounded style={{backgroundColor: '#0062CC', width: 100, height:40 }}>Submit</MDBBtn>
                  </div>
                </form>
                
              </MDBCardBody>
            </MDBCard>
          </MDBCol>

          <MDBCol md="9" className="justify-content-center">
      <MDBCard className="card-custom pb-4">
        <MDBCardBody className="mt-0 mx-5">
          <div className="text-center mb-3 pb-2 mt-3">
            <MDBTypography tag="h4" style={{ color: '#495057' }} >Check Out </MDBTypography>
          </div>

          <form className="mb-0">
            <MDBRow className="mb-4">
              <MDBCol>
                <MDBInput label='Email' type='text' />
              </MDBCol>
              <MDBCol>
                <MDBInput label='Cardholder Number' type='text' />
              </MDBCol>
            </MDBRow>
            <MDBRow className="mb-4">
              <MDBCol>
                <MDBInput label='Start Date' type='text' />
              </MDBCol>
              <MDBCol>
                <MDBInput label='End Date' type='text' />
              </MDBCol>
            </MDBRow>
            <MDBRow className="mb-4">
              <MDBCol>
                <MDBInput label='CVC' type='text' />
              </MDBCol>
              <MDBCol>
                <MDBInput label='Country or Region' type='text' />
              </MDBCol>
            </MDBRow>

            <div className="float-end">
              <MDBBtn rounded style={{backgroundColor: '#0062CC', width: 100, height:40 }} onClick={gobackhome}>Pay now</MDBBtn>
            </div>
          </form>
          
        </MDBCardBody>
      </MDBCard>
        </MDBCol>
      </div>
    

    </>
  );
}