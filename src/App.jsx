import { useState } from 'react';
import './styles/App.css';
import Sidebar from './components/Sidebar.jsx';
import FormControl from './components/FormControl/FormControl.jsx';
import Resume from './components/Resume/Resume.jsx';
import exampleData from './example-data.js';
import ExperienceFormItems from './components/FormControl/Experience/ExperienceFormItems';
import PersonalDetails from './components/FormControl/PersonalDetails/PersonalDetails';

function App() {
  //Functionality States
  const [currentPage, setCurrentPage] = useState('content');
  const [layout, setLayout] = useState('top');

  //PersonalDetails states
  const [personalDetails, setPersonalDetails] = useState(
    exampleData.personalDetails
  );

  //Education States
  const [educationItems, setEducationItems] = useState(
    exampleData.sections.educations
  );

  const [isEducationFormOpen, setIsEducationFormOpen] = useState(false);
  const [editingEducationId, setEditingEducationId] = useState(null);

  //Experience states
  const [experienceItems, setExperienceItems] = useState(
    exampleData.sections.experiences
  );

  const [isExperienceFormOpen, setIsExperienceFormOpen] = useState(false);
  const [editingExperienceId, setEditingExperienceId] = useState(null);

  //Data Control
  const clearResume = () => {
    setPersonalDetails(emptyPersonalDetails);
    setEducationItems([]);
    setExperienceItems([]);
  };

  const loadExample = () => {
    setPersonalDetails(exampleData.personalDetails);
    setEducationItems(exampleData.sections.educations);
    setExperienceItems(exampleData.sections.experiences);
  };

  const emptyPersonalDetails = {
    fullName: '',
    email: '',
    phoneNumber: '',
    address: '',
  };

  //Education Functions
  const toggleEducationForm = () => {
    setIsEducationFormOpen((prev) => !prev);
  };

  const deleteEducationItem = (idToDelete) => {
    setEducationItems((prevItems) =>
      prevItems.filter((item) => item.id !== idToDelete)
    );
    setEditingEducationId(null);
  };

  const saveEducationItem = () => {
    setEditingEducationId(null);
  };

  const openEducationItem = (idToOpen) => {
    setEditingEducationId(idToOpen);
  };

  const getEditingEducationItem = () => {
    if (educationItems) {
      return educationItems.find((item) => item.id === editingEducationId);
    }
  };

  const closeEducationForm = () => {
    setEditingEducationId(null);
  };

  const addNewEducationItem = () => {
    const newItem = {
      id: crypto.randomUUID(),
      school: '',
      degree: '',
      location: '',
      startDate: '',
      endDate: '',
    };

    setEducationItems((prev) => [...prev, newItem]);
    setEditingEducationId(newItem.id);
    isEducationFormOpen(true);
  };

  //Experience functions
  const toggleExperienceForm = () => {
    setIsExperienceFormOpen((prev) => !prev);
  };

  const deleteExperienceItem = (idToDelete) => {
    setExperienceItems((prevItems) =>
      prevItems.filter((item) => item.id !== idToDelete)
    );
    setEditingExperienceId(null);
  };

  const openExperienceItem = (idToOpen) => {
    setEditingExperienceId(idToOpen);
  };

  const addNewExperienceItem = () => {
    const newItem = {
      id: crypto.randomUUID(),
      companyName: '',
      position: '',
      location: '',
      startDate: '',
      endDate: '',
    };

    setExperienceItems((prev) => [...prev, newItem]);
    setEditingExperienceId(newItem.id);
  };

  const handlChange = (e) => {
    const key = e.target.dataset.key;
    const value = e.target.value;

    setPersonalDetails((prev) => ({
      ...prev,
      [key]: value,
    }));
  };

  const handleEducationChange = (id, e) => {
    const { value, dataset } = e.target;
    const key = dataset.key;

    setEducationItems((prevItems) =>
      prevItems.map((item) =>
        item.id === id ? { ...item, [key]: value } : item
      )
    );
  };

  const handleExperienceChange = (id, e) => {
    const { value, dataset } = e.target;
    const key = dataset.key;

    setExperienceItems((prevItems) =>
      prevItems.map((item) =>
        item.id === id ? { ...item, [key]: value } : item
      )
    );
  };

  const getEditingExperienceItem = () => {
    if (experienceItems) {
      return experienceItems.find((item) => item.id === editingExperienceId);
    }
  };

  const closeExperienceForm = () => {
    setEditingExperienceId(null);
  };

  return (
    <div className="app">
      <div className="edit-side">
        <Sidebar onGoToPage={setCurrentPage} page={currentPage} />
        <FormControl
          onClear={clearResume}
          onTemplateLoad={loadExample}
          personalDetails={personalDetails}
          educationFormState={isEducationFormOpen}
          switchEducation={toggleEducationForm}
          educationItems={educationItems}
          educationItemToEdit={getEditingEducationItem()}
          onChange={handlChange}
          deleteEducationItem={deleteEducationItem}
          openEducationItem={openEducationItem}
          educationEditHandle={handleEducationChange}
          educationSave={closeEducationForm}
          addNewEducationItem={addNewEducationItem}
          experienceItems={experienceItems}
          experienceFormState={isExperienceFormOpen}
          switchExperience={toggleExperienceForm}
          deleteExperienceItem={deleteExperienceItem}
          openExperienceItem={openExperienceItem}
          experienceItemToEdit={getEditingExperienceItem()}
          experienceEditHandle={handleExperienceChange}
          experienceSave={closeExperienceForm}
          addNewExperienceItem={addNewExperienceItem}
        />
      </div>
      <div className="resume-side">
        <Resume
          personalDetails={personalDetails}
          educations={educationItems}
          experiences={experienceItems}
          layout={layout}
        />
      </div>
    </div>
  );
}

export default App;
