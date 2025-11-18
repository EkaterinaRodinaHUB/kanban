const LIST_TYPES = {
  BACKLOG: "Backlog",
  TODO: "Ready",
  IN_PROGRESS: "In Progress",
  DONE: "Finished",
};

const LIST_COPY = {
  [LIST_TYPES.BACKLOG]: "Backlog",
  [LIST_TYPES.TODO]: "Ready",
  [LIST_TYPES.IN_PROGRESS]: "In Progress",
  [LIST_TYPES.DONE]: "Finished",
};


export { LIST_TYPES, LIST_COPY};