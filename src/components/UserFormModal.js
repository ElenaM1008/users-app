import React, { useEffect } from 'react';
import {
  Dialog,
  DialogTitle,
  DialogContent,
  TextField,
  DialogActions,
  Button,
  MenuItem,
} from '@mui/material';
import { useForm, Controller } from 'react-hook-form';

const roles = ['Admin', 'User', 'Manager'];

const UserFormModal = ({ open, handleClose, user, onSave }) => {
  const {
    control,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm({
    defaultValues: {
      name: '',
      email: '',
      phone: '',
      role: 'User',
    },
  });

  useEffect(() => {
    if (user) {
      reset({
        name: user.name || '',
        email: user.email || '',
        phone: user.phone || '',
        role: user.role || 'User',
      });
    } else {
      reset({
        name: '',
        email: '',
        phone: '',
        role: 'User',
      });
    }
  }, [user, reset, open]);

  const onSubmit = (data) => {
    onSave(data);
    handleClose();
    reset();
  };

  return (
    <Dialog open={open} onClose={() => { handleClose(); reset(); }} fullWidth maxWidth="sm">
      <DialogTitle>{user ? 'Редактировать пользователя' : 'Добавить пользователя'}</DialogTitle>
      <DialogContent>
        <form onSubmit={handleSubmit(onSubmit)} id="user-form" noValidate>
          <Controller
            name="name"
            control={control}
            rules={{
              required: 'Обязательное поле',
              minLength: { value: 2, message: 'Минимум 2 символа' },
            }}
            render={({ field }) => (
              <TextField
                {...field}
                label="Имя"
                fullWidth
                margin="normal"
                error={!!errors.name}
                helperText={errors.name?.message}
              />
            )}
          />
          <Controller
            name="email"
            control={control}
            rules={{
              required: 'Обязательное поле',
              pattern: {
                value: /^\S+@\S+$/i,
                message: 'Некорректный формат email',
              },
            }}
            render={({ field }) => (
              <TextField
                {...field}
                label="Email"
                fullWidth
                margin="normal"
                error={!!errors.email}
                helperText={errors.email?.message}
              />
            )}
          />
          <Controller
            name="phone"
            control={control}
            rules={{
              required: 'Обязательное поле',
              pattern: {
                value: /^(\+7|7|8)?[-\s]?[0-9]{3}[-\s]?[0-9]{3}[-\s]?[0-9]{2}[-\s]?[0-9]{2}$/,
                message: 'Некорректный формат телефона (RU)',
              },
            }}
            render={({ field }) => (
              <TextField
                {...field}
                label="Телефон"
                fullWidth
                margin="normal"
                error={!!errors.phone}
                helperText={errors.phone?.message}
              />
            )}
          />
          <Controller
            name="role"
            control={control}
            rules={{ required: 'Выберите роль' }}
            render={({ field }) => (
              <TextField
                {...field}
                select
                label="Роль"
                fullWidth
                margin="normal"
                error={!!errors.role}
                helperText={errors.role?.message}
              >
                {roles.map((role) => (
                  <MenuItem key={role} value={role}>
                    {role}
                  </MenuItem>
                ))}
              </TextField>
            )}
          />
        </form>
      </DialogContent>
      <DialogActions>
        <Button onClick={() => { handleClose(); reset(); }}>Отмена</Button>
        <Button type="submit" form="user-form" variant="contained" color="primary">
          {user ? 'Сохранить' : 'Добавить'}
        </Button>
      </DialogActions>
    </Dialog>
  );
};

export default UserFormModal;