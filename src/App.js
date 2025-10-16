import React, { useState, useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { addUser, updateUser, deleteUser } from './slices/usersSlice';
import { selectPaginatedUsers, selectUsers } from './slices/usersSelectors';
import { Box, Button, Typography } from '@mui/material';
import UserTable from './components/UserTable';
import UserFormModal from './components/UserFormModal';
import Pagination from './components/Pagination';

const App = () => {
  const dispatch = useDispatch();
  const [openModal, setOpenModal] = useState(false);
  const [editingUser, setEditingUser] = useState(null);
  const [currentPage, setCurrentPage] = useState(1);
  const pageSize = 10;

  const paginatedUsers = useSelector((state) => selectPaginatedUsers(state, pageSize, currentPage));
  const allUsers = useSelector(selectUsers);

  useEffect(() => {
    const totalUsers = allUsers.length;
    const totalPages = Math.ceil(totalUsers / pageSize);
    if (currentPage > totalPages) {
      setCurrentPage(totalPages);
    }
  }, [allUsers, pageSize, currentPage]);

  const handleAddUser = (data) => {
    dispatch(addUser(data));
  };

  const handleUpdateUser = (data) => {
    if (editingUser && editingUser.id) {
      dispatch(updateUser({ id: editingUser.id, ...data }));
    }
  };

  const handleDeleteUser = (id) => {
    dispatch(deleteUser(id));
  };

  const handleOpenModal = (user = null) => {
    setOpenModal(true);
    setEditingUser(user);
  };

  const handleCloseModal = () => {
    setOpenModal(false);
    setEditingUser(null);
  };

  const handleOnPageChange = (page) => {
    setCurrentPage(page);
  };

  return (
    <Box 
      sx={{ 
        display: 'flex', 
        flexDirection: 'column', 
        minHeight: '100vh', 
        p: 2
      }}
    >
      <Box sx={{ flexGrow: 1 }}>
        <Typography variant="h4" component="h1" gutterBottom>
          Список пользователей
        </Typography>
        <Button variant="contained" onClick={() => handleOpenModal(null)} sx={{ mb: 2 }}>
          Добавить пользователя
        </Button>
      <UserFormModal
        open={openModal}
        handleClose={handleCloseModal}
        user={editingUser}
        onSave={(data) => (editingUser ? handleUpdateUser(data) : handleAddUser(data))}
      />
      <UserTable
        users={paginatedUsers}
        onEdit={handleOpenModal}
        onDelete={handleDeleteUser}
      />
      </Box>
      <Box sx={{ mt: 'auto', py: 2 }}>
      <Pagination
        currentPage={currentPage}
        totalPages={Math.ceil(allUsers.length / pageSize)}
        onPageChange={handleOnPageChange}
      />

      </Box>
      
    </Box>
  );
};

export default App;
