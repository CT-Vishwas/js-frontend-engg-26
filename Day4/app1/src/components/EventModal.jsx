
import Modal from 'react-bootstrap/Modal';
import christmasParty from '../assets/christmasParty.png'
function EventModal({event, showModal, handleClose}) {


    return (
        <>
            <Modal show={showModal} onHide={handleClose}>
                <Modal.Header closeButton>
                    <Modal.Title>{event.title}</Modal.Title>
                </Modal.Header>
                <Modal.Body>
                    <img src={christmasParty} alt={event.title} className='img-fluid' style={{ width:'100%' }} />
                </Modal.Body>
                {/* <Modal.Footer>
                    <Button variant="secondary" onClick={handleClose}>
                        Close
                    </Button>
                    <Button variant="primary" onClick={handleClose}>
                        Save Changes
                    </Button>
                </Modal.Footer> */}
            </Modal>
        </>
    );
}

export default EventModal;