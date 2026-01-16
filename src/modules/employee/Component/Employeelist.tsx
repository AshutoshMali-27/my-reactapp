import { Card } from "flowbite-react";
import React, { useState } from "react";
import { Avatar, List, ListItem, Pagination } from "flowbite-react";
import profilePic from "../../../assets/images/profile-picture-5.jpg";
import profilePic3 from "../../../assets/images/profile-picture-3.jpg";
import profilePic2 from "../../../assets/images/profile-picture-2.jpg";
import profilePic1 from "../../../assets/images/profile-picture-1.jpg";
import { Label, TextInput } from "flowbite-react";
import { HiMail, HiSearch } from "react-icons/hi";
export default function Employeelist() {
  const [currentPage, setCurrentPage] = useState(1);

  const onPageChange = (page: number) => setCurrentPage(page);
  return (
    <>
      <Card className="max-w-full">
        <div className="max-w-full">
          <TextInput
            id="email4"
            type="email"
            rightIcon={HiSearch}
            placeholder="Search Employee"
            required
          />
        </div>

        <div className="overflow-x-auto">
          <List
            unstyled
            className="max-w-md divide-y divide-gray-200 dark:divide-gray-700"
          >
            <ListItem className="pb-3 sm:pb-4">
              <div className="flex items-center space-x-4 rtl:space-x-reverse">
                <Avatar img={profilePic} alt="Neil image" rounded size="sm" />
                <div className="min-w-0 flex-1">
                  <p className="truncate text-sm font-medium text-gray-900 dark:text-white">
                    Neil Sims
                  </p>
                  <p className="truncate text-sm text-gray-500 dark:text-gray-400">
                    Your Company | Chief Executive Officer
                  </p>
                </div>
              </div>
            </ListItem>
            <ListItem className="py-3 sm:py-4">
              <div className="flex items-center space-x-4 rtl:space-x-reverse">
                <Avatar img={profilePic3} alt="Neil image" rounded size="sm" />
                <div className="min-w-0 flex-1">
                  <p className="truncate text-sm font-medium text-gray-900 dark:text-white">
                    Bonnie Green
                  </p>
                  <p className="truncate text-sm text-gray-500 dark:text-gray-400">
                    Head Office | Pre-Sales Executive
                  </p>
                </div>
              </div>
            </ListItem>
            <ListItem className="py-3 sm:py-4">
              <div className="flex items-center space-x-4 rtl:space-x-reverse">
                <Avatar img={profilePic2} alt="Neil image" rounded size="sm" />
                <div className="min-w-0 flex-1">
                  <p className="truncate text-sm font-medium text-gray-900 dark:text-white">
                    Michael Gough
                  </p>
                  <p className="truncate text-sm text-gray-500 dark:text-gray-400">
                    Head Office | Department Head
                  </p>
                </div>
              </div>
            </ListItem>
            <ListItem className="py-3 sm:py-4">
              <div className="flex items-center space-x-4 rtl:space-x-reverse">
                <Avatar img={profilePic1} alt="Neil image" rounded size="sm" />
                <div className="min-w-0 flex-1">
                  <p className="truncate text-sm font-medium text-gray-900 dark:text-white">
                    Thomas Lean
                  </p>
                  <p className="truncate text-sm text-gray-500 dark:text-gray-400">
                    Head Office | Product Manager
                  </p>
                </div>
              </div>
            </ListItem>
          </List>
        </div>
        <div className="flex overflow-x-auto sm:justify-center">
          <Pagination
            layout="table"
            currentPage={currentPage}
            itemsPerPage={10}
            totalItems={100}
            onPageChange={onPageChange}
          />
        </div>
      </Card>
    </>
  );
}
