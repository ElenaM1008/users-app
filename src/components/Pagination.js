import React from 'react';
import { Box, IconButton } from '@mui/material';
import { ArrowBack, ArrowForward } from '@mui/icons-material';

const Pagination = ({ currentPage, totalPages, onPageChange }) => {
  return (
    <Box display="flex" justifyContent="center" alignItems="center" margin={2}>
      <IconButton
        disabled={currentPage === 1}
        onClick={() => onPageChange(currentPage - 1)}
      >
        <ArrowBack />
      </IconButton>
      <Box mx={2}>
        {currentPage} / {totalPages}
      </Box>
      <IconButton
        disabled={currentPage === totalPages}
        onClick={() => onPageChange(currentPage + 1)}
      >
        <ArrowForward />
      </IconButton>
    </Box>
  );
};

export default Pagination;