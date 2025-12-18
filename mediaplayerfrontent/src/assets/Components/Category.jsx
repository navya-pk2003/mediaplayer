import React, { useEffect, useState } from 'react'
import { Button, FloatingLabel, Form, Modal } from 'react-bootstrap';
import { addCategoryApi, deleteCategoryApi, displayCategoryAPI } from '../Services/allApi';
import { toast } from 'react-toastify';

function Category() {

  const [category, setCategory] = useState("");
  const [categories, setCategories] = useState([]);

  const [show, setShow] = useState(false);
  const handleShow = () => setShow(true);
  const handleClose = () => setShow(false);

  // Fetch Category Details
  const getAllCategories = async () => {
    try {
      const response = await displayCategoryAPI();
      setCategories(response.data);  // store array of categories
    } catch (err) {
      console.log(err);
    }
  };

  useEffect(() => {
    getAllCategories();
  }, []);

  // Add Category
  const addCategory = async () => {
    if (!category) {
      toast.warning("Please enter a category");
      return;
    }

    try {
      const result = await addCategoryApi({ name: category });

      if (result.status >= 200 && result.status < 300) {
        toast.success("Category added successfully");
        setCategory("");
        handleClose();
        getAllCategories(); // refresh list
      }

    } catch (err) {
      console.log(err);
    }
  };
   const deleteCategory=async(id)=>{
      try{
        const result1=await deleteCategoryApi(id)
        console.log(result1);
        if(result1.status>=200 && result1.status<300){
          getAllCategories()
        }      
      }
      catch(err){
        console.log(err);
        
      }
  
    }

  return (
    <>
      <div className='ms-3 mb-3 d-flex justify-content-between align-items-center'>
        <h3 className='text-danger'>Categories</h3>
        <button onClick={handleShow} className='btn btn-danger rounded-5'>
          <i className='fa-solid fa-plus'></i>
        </button>
      </div>

      {/* Display Category Details */}
      {
        categories.length > 0 ?
          categories.map(cat => (
            <div key={cat.id} className='d-flex justify-content-between border border-3 border-success p-2 me-2 mb-2'>
              <h5 className='text-primary'>{cat.name}</h5>
              <button onClick={() => deleteCategory(cat.id)} className='btn me-3'>
                <i className='fa-solid fa-trash text-danger'></i>
              </button>
            </div>
          ))
          :
          <div className='text-danger mx-2'>No category added</div>
      }

      {/* Modal */}
      <Modal
        show={show}
        onHide={handleClose}
        backdrop="static"
        keyboard={false}
      >
        <Modal.Header closeButton>
          <Modal.Title className='text-danger'>Category Details</Modal.Title>
        </Modal.Header>

        <Modal.Body className='border mx-4'>
          <FloatingLabel controlId="floatingInput" label="Category Name">
            <Form.Control
              type="text"
              placeholder="Category Name"
              value={category}
              onChange={(e) => setCategory(e.target.value)}
            />
          </FloatingLabel>
        </Modal.Body>

        <Modal.Footer>
          <Button variant="secondary" onClick={handleClose}>Cancel</Button>
          <Button onClick={addCategory} className='btn btn-danger'>Add</Button>
        </Modal.Footer>
      </Modal>
    </>
  )
}

export default Category;
