import { createSelector } from 'reselect';

export const selectUsers = (state) => state.users.list;

export const selectPaginatedUsers = createSelector(
  [
    selectUsers,
    (state, pageSize) => pageSize,
    (state, pageSize, currentPage) => currentPage
  ],
  (users, pageSize, currentPage) => {
    const start = (currentPage - 1) * pageSize;
    return users.slice(start, start + pageSize);
  }
);