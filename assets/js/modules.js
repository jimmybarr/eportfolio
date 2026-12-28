/*
	MODULE LIST - this is the only file you need to edit to add modules or assignments.

	TO ADD AN ASSIGNMENT
	1. Put the file in the module's folder, e.g. assignments/secure-software-development/unit-05/
	2. Add a "work" list to that unit (see Unit 04 below). "word" is optional.
	Units with no "work" show "Coming soon" automatically.

	TO ADD A MODULE
	Copy the template below, paste it after the last module's closing "},"
	and remove the // from the start of each line.

	//	{
	//		id: 'module-name',                      // unique, lowercase, no spaces
	//		title: 'Module Name',
	//		date: 'January 2027',
	//		description: 'One or two sentences about the module.',
	//		folder: 'assignments/module-name/',
	//		open: false,                            // true = expanded when the page loads
	//		units: [                                // leave as [] to show the module as "Coming soon"
	//			{ no: '01', title: 'First unit title' },
	//			{ no: '02', title: 'Second unit title' }
	//		]
	//	},
*/
window.PORTFOLIO_MODULES = [
	{
		id: 'secure-software-development',
		title: 'Secure Software Development',
		date: 'Computer Science – October 2026',
		description: 'The module covers secure software development principles, system modelling, programming concepts, testing, operating systems, cryptography and distributed computing.',
		folder: 'assignments/secure-software-development/',
		open: true,
		units: [
			{ no: '01', title: 'Introduction to Secure Software Development' },
			{ no: '02', title: 'UML Modelling to Support Secure System Planning' },
			{ no: '03', title: 'Programming Languages: History, Concepts & Design' },
			{ no: '04', title: 'Exploring Programming Language Concepts', work: [
				{
					title: 'Recursion and Regular Expressions – Reflections',
					type: 'Written work',
					pdf: 'unit-04/unit-04-assignment.pdf',
					word: 'unit-04/unit-04-assignment.docx'
				}
			] },
			{ no: '05', title: 'An Introduction to Testing' },
			{ no: '06', title: 'Using Linters to Support Python Testing' },
			{ no: '07', title: 'Introduction to Operating Systems', work: [
				{
					title: 'Exploring a Simple Python Shell',
					type: 'Practical work',
					pdf: 'unit-07/unit-07-assignment.pdf',
					word: 'unit-07/unit-07-assignment.docx'
				}
			] },
			{ no: '08', title: 'Cryptography and Its Use in Operating Systems', work: [
				{
					title: 'Collaborative Discussion 2: The Use of AI in the Design of Secure Software',
					type: 'Written work',
					pdf: 'unit-08/unit-08-assignment.pdf'
				}
			] },
			{ no: '09', title: 'Developing an API for a Distributed Environment', work: [
				{
					title: 'RESTful API practical – Developing an API for a Distributed Environment',
					type: 'Unit 09 written work',
					pdf: 'unit-09/unit-09-assignment.pdf'
				}
			] },
			{ no: '10', title: 'From Distributed Computing to Microarchitectures' },
			{ no: '11', title: 'Future Trends in Secure Software Development' },
			{ no: '12', title: 'Code Demonstrations & Concluding our Study of Secure Software Development' }
		]
	},

	// Paste new modules here.
];
