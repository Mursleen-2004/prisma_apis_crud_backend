import prisma from "../config/db.js";

const userRepository = {
  // CREATE USER
  createUser: async (data) => {
    return await prisma.user.create({
      data,
    });
  },

  // GET ALL USERS
  allUsers: async () => {
    return await prisma.user.findMany({
      orderBy: { id: "asc" },
    });
  },

  // FIND USER BY ID
  findUserById: async (id) => {
    return await prisma.user.findUnique({
      where: { id },
    });
  },

  // UPDATE USER
  updateUser: async (id, data) => {
    return await prisma.user.update({
      where: { id },
      data,
    });
  },

  // DELETE USER
  deleteUser: async (id) => {
    return await prisma.user.delete({
      where: { id },
    });
  },
};

export default userRepository;
