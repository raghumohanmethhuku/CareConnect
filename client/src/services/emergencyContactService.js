import axiosInstance from "./axiosInstance";

const addEmergencyContact = async (contactData) => {

    const response = await axiosInstance.post(

        "/emergency-contacts",

        contactData

    );

    return response.data;

};
const getEmergencyContacts = async () => {

    const response = await axiosInstance.get(

        "/emergency-contacts"

    );

    return response.data;

};
const updateEmergencyContact = async (id,contactData

) => {

    const response = await axiosInstance.put(

        `/emergency-contacts/${id}`,

        contactData

    );

    return response.data;

};
const deleteEmergencyContact = async (

    id

) => {

    const response = await axiosInstance.delete(

        `//emergency-contacts/${id}`

    );

    return response.data;

};
export {addEmergencyContact,getEmergencyContacts,updateEmergencyContact, deleteEmergencyContact}