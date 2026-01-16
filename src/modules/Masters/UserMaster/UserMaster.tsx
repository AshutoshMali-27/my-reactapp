import React, { useState } from "react";
import {
  Button,
  Modal,
  TextInput,
  Label,
  Checkbox,
  Select,
  Table,
  ModalHeader,
  ModalBody,
  ModalFooter,
  TableHead,
  TableHeadCell,
  TableBody,
  TableCell,
  TableRow,
} from "flowbite-react";

export default function UserMaster() {
  const [showModal, setShowModal] = useState(false);

  const dummyData = [
    {
      id: 1,
      username: "asm123",
      fullname: "Ashutosh Mali",
      mobile: "9876543210",
      email: "ashutosh@example.com",
      empCode: "EMP001",
      branch: "Mumbai",
      designation: "Developer",
      userType: "Admin",
    },
    {
      id: 2,
      username: "jsmith",
      fullname: "John Smith",
      mobile: "9123456780",
      email: "john@example.com",
      empCode: "EMP002",
      branch: "Pune",
      designation: "Manager",
      userType: "User",
    },
  ];
  return (
    <div className="col-12">
      <div className="card">
        {/* Card Header */}
        <div className="card-header flex items-center justify-between border-b p-4">
          <h4 className="text-xl font-semibold">User Master</h4>
          <div className="flex items-center gap-3">
            <img
              src="/assets/images/excel.png"
              alt="Export to Excel"
              className="cursor-pointer"
              style={{ width: "35px" }}
              onClick={() => console.log("Export to Excel")}
            />
            <Button color="light" onClick={() => setShowModal(true)}>
              Add User
            </Button>
          </div>
        </div>

        {/* Modal */}
        <Modal show={showModal} size="6xl" onClose={() => setShowModal(false)}>
          <ModalHeader>Add User</ModalHeader>
          <ModalBody>
            <form className="grid grid-cols-2 gap-4">
              <div>
                <Label htmlFor="username">User Name</Label>
                <TextInput
                  id="username"
                  placeholder="Enter username"
                  required
                />
              </div>
              <div>
                <Label htmlFor="password">Password</Label>
                <TextInput
                  type="password"
                  id="password"
                  placeholder="Enter password"
                  required
                />
              </div>
              <div>
                <Label htmlFor="fullname">Full Name</Label>
                <TextInput
                  id="fullname"
                  placeholder="Enter full name"
                  required
                />
              </div>
              <div>
                <Label htmlFor="mobile">Mobile</Label>
                <TextInput
                  id="mobile"
                  placeholder="Enter mobile"
                  maxLength={10}
                />
              </div>
              <div>
                <Label htmlFor="email">Email ID</Label>
                <TextInput id="email" placeholder="Enter email" type="email" />
              </div>
              <div>
                <Label htmlFor="empcode">Employee Code</Label>
                <TextInput id="empcode" placeholder="Enter employee code" />
              </div>
              <div>
                <Label htmlFor="branch">Branch Code</Label>
                <Select id="branch">
                  <option value="">Select Branch</option>
                </Select>
              </div>
              <div>
                <Label htmlFor="designation">Designation</Label>
                <Select id="designation">
                  <option value="">Select Designation</option>
                </Select>
              </div>
              <div>
                <Label htmlFor="usertype">User Type</Label>
                <Select id="usertype">
                  <option value="">Select User Type</option>
                </Select>
              </div>

              {/* Checkboxes */}
              {/* <div className="col-span-2 flex flex-wrap gap-4 mt-2">
                <Checkbox id="isActive" label="IsActive" />
                <Checkbox id="allowDownloadData" label="Allow Download Data" />
                <Checkbox id="dataAccessMASK" label="DATA Access - MASK" />
                <Checkbox id="dataAccessMACM" label="DATA Access - MACM" />
                <Checkbox id="unMaskPi" label="UnMask PI Data" />
              </div> */}
            </form>
          </ModalBody>
          <ModalFooter>
            <Button color="gray" onClick={() => setShowModal(false)}>
              Close
            </Button>
            <Button color="light">Reset</Button>
            <Button>Save</Button>
          </ModalFooter>
        </Modal>

        {/* Table */}
        <div className="card-body p-4">
          <Table hoverable={true}>
            <TableHead>
              <TableHeadCell>Sr.No.</TableHeadCell>
              <TableHeadCell>User Name</TableHeadCell>
              <TableHeadCell>Full Name</TableHeadCell>
              <TableHeadCell>Mobile</TableHeadCell>
              <TableHeadCell>Email</TableHeadCell>
              <TableHeadCell>Emp. Code</TableHeadCell>
              <TableHeadCell>Branch</TableHeadCell>
              <TableHeadCell>Designation</TableHeadCell>
              <TableHeadCell>User Type</TableHeadCell>
              <TableHeadCell>Actions</TableHeadCell>
            </TableHead>
            <TableBody className="divide-y">
              {dummyData.map((user, index) => (
                <TableRow key={user.id} className="bg-white dark:bg-gray-800">
                  <TableCell>{index + 1}</TableCell>
                  <TableCell>{user.username}</TableCell>
                  <TableCell>{user.fullname}</TableCell>
                  <TableCell>{user.mobile}</TableCell>
                  <TableCell>{user.email}</TableCell>
                  <TableCell>{user.empCode}</TableCell>
                  <TableCell>{user.branch}</TableCell>
                  <TableCell>{user.designation}</TableCell>
                  <TableCell>{user.userType}</TableCell>
                  <TableCell>
                    <button className="text-blue-600 hover:underline">
                      Edit
                    </button>{" "}
                    |{" "}
                    <button className="text-red-600 hover:underline">
                      Delete
                    </button>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </div>
      </div>
    </div>
  );
}
