import * as Yup from 'yup';

const validationrules=Yup.object().shape({
unm:Yup.string().required().min(5,'minimum 5 characters needed').max(10,'max 10 charactes allowed'),
ag:Yup.number().required('age can not be empty').positive('age must be positive').max(20,'age above 20 not allowed'),
dept:Yup.string().required('dept can not be empty').length(10,'dept should be of 10 characters').lowercase().strict(),
em:Yup.string().required('email can not be empty').email("enter valid email"),
loc:Yup.string().required("location must be selected")
});

export default validationrules;