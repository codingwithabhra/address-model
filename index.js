const express = require("express");
const app = express();

app.use(express.json());

const cors = require("cors");
const corsOption = {
    origin: "*",
    credentials: true,
    optionSuccessStatus: 200,
};

app.use(cors(corsOption));

const Addressdata = require("./model/address.model");
const { initialisedatabase } = require("./db/db.connect");
initialisedatabase();

//creating new address data
async function createAddressData(newData){
    try {
        const createAddressData = await Addressdata(newData); 
        const savedata = await createAddressData.save();
        return savedata;
    } catch (error) {
        throw error;
    }
};

app.get("/", (req, res) => {
    res.send("Hello from cart express server");
});

// to send data to DB
app.post("/address", async(req, res) => {
    try {
        const newaddressData = await createAddressData(req.body);
        res.status(200).json({message: "Data added successfully", newaddressData: newaddressData});
    } catch (error) {
        res.status(500).json({error: "Failed to add data to database"})
    }
});

// to get all address from DB
async function getAllAddress(){
    try {
        const allAddress = await Addressdata.find();
        return allAddress;
    } catch (error) {
        throw error;
    }
}

app.get("/address", async(req, res) => {
    try {
        const allAddress = await getAllAddress();
        if(allAddress.length != 0){
            res.json(allAddress);
        } else {
            res.status(404).json({error: "Data not found"})
        }
    } catch (error) {
        res.status(500).json({error: "Failed to get data"});
    }
});

// to delete from DB
async function deleteAddress(addressId){
    try {
        const deleteAddress = await Addressdata.findByIdAndDelete(addressId);
        return deleteAddress;
    } catch (error) {
        throw error;
    }
}

app.delete("/address/:addressId", async(req, res)=> {
    try {
        const deleteData = await deleteAddress(req.params.addressId);
        if(deleteData){
            res.status(200).json({message: "Data deleted successfully"});
        }
    } catch (error) {
        res.status(500).json({error: "Failed to delete address"})
    }
});

//to update DB 
async function updateAddress(addressId, dataToUpdate){
    try {
        const updateAddressData = await Addressdata.findByIdAndUpdate(addressId, dataToUpdate, {new:true});
        return updateAddressData;
    } catch (error) {
        throw error;
    }
}

app.post("/address/:addressId", async(req, res) => {
    try {
        const updateData = await updateAddress(req.params.addressId, req.body);
        if(updateData){
            res.status(200).json({message: "Data updated successfully", updateData:updateData})
        } else {
            res.status(404).json({error: "Address not found"})
        }
    } catch (error) {
        res.status(500).json({error: "Failed to update"})
    }
})

const PORT = 3000;
app.listen(PORT, () => {
    console.log(`Server is running on PORT ${PORT}`);
})