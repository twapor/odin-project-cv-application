const exampleData = {
  personalDetails: {
    fullName: 'John Doe',
    email: 'john.doe@mail.md',
    phoneNumber: '+44 1234 5678 9012',
    address: 'Shire, Middle Earth',
  },

  sections: {
    educations: [
      {
        degree: 'Bachelors in Economics',
        school: 'London City University',
        location: 'New York City, US',
        startDate: '08/2020',
        endDate: 'present',
        id: crypto.randomUUID(),
      },
      {
        degree: "Master's Degree in Math",
        school: 'Hidden University',
        location: 'New York City, US',
        startDate: '08/2020',
        endDate: 'present',
        id: crypto.randomUUID(),
      },
    ],

    experiences: [
      {
        companyName: 'Umbrella Inc.',
        positionTitle: 'UX & UI Designer',
        location: 'New York City, US',
        description:
          'Designed and prototyped user interface patterns for various clients in various industries, ranging from self-service apps within the telecommunications-sector to mobile games for IOS and Android',
        startDate: '08/2020',
        endDate: 'present',
        id: crypto.randomUUID(),
      },
      {
        companyName: 'Black Mesa Labs',
        positionTitle: 'UX Research Assistant',
        location: 'Berlin, Germany',
        description:
          'Supported senior researchers on accessibility standards for the open web. Created and usability tested wireframes and prototypes. Produced interactive documentation for quick onboarding of new researchers.',
        startDate: '04/2018',
        endDate: '02/2019',
        id: crypto.randomUUID(),
      },
    ],
  },
};

export default exampleData;
