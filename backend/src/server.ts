import mongoose from 'mongoose';
import app from './app.js';
import { config } from './app/config/index.js';
import { User } from './app/modules/user/user.model.js';

const ensureDefaultSuperAdmin = async () => {
  const existingAdmin = await User.findOne({ role: 'super_admin' });
  if (!existingAdmin) {
    await User.create({
      username: config.superAdminUsername,
      password: config.superAdminPassword,
      role: 'super_admin',
      displayName: 'Super Admin',
      isActive: true,
    });
    console.log(`Seeded default super_admin user "${config.superAdminUsername}"`);
  }
};

const startServer = async () => {
  try {
    await mongoose.connect(config.databaseUrl);
    console.log('Connected to MongoDB successfully');
    await ensureDefaultSuperAdmin();

    app.listen(config.port, () => {
      console.log(`ExamPrep backend running on http://localhost:${config.port}`);
    });
  } catch (error) {
    console.error('Failed to start server:', error);
    process.exit(1);
  }
};

startServer();
