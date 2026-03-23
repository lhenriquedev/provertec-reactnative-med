export type SchoolInput = {
  name: string;
  address: string;
};

export type SchoolClassInput = {
  name: string;
  shift: string;
  schoolYear: string;
  schoolId: string;
};

export type SerializedSchool = SchoolInput & {
  id: string;
  classesCount: number;
};

export type SerializedSchoolClass = {
  id: string;
  name: string;
  shift: string;
  schoolYear: string;
  schoolId: string;
};

export type SchoolClassModelShape = SerializedSchoolClass & {
  update: (attrs: {
    name: string;
    shift: string;
    schoolYear: string;
  }) => SchoolClassModelShape;
  destroy: () => void;
};

export type SchoolModelShape = SchoolInput & {
  id: string;
  update: (attrs: SchoolInput) => SchoolModelShape;
  classes: {
    length: number;
    models: SchoolClassModelShape[];
  };
  destroy: () => void;
};

export type MockSchemaShape = {
  schools: {
    all: () => {
      models: SchoolModelShape[];
    };
    find: (id: string) => SchoolModelShape | null;
    create: (attrs: SchoolInput) => SchoolModelShape;
  };
  classes: {
    all: () => {
      models: SchoolClassModelShape[];
    };
    where: (query: { schoolId: string }) => {
      models: SchoolClassModelShape[];
    };
    find: (id: string) => SchoolClassModelShape | null;
    create: (attrs: {
      name: string;
      shift: string;
      schoolYear: string;
      school: SchoolModelShape;
    }) => SchoolClassModelShape;
  };
};
