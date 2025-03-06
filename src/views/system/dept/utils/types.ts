interface FormItemProps {
  id: number;
  higherDeptOptions: Record<string, unknown>[];
  parentId: number;
  name: string;
  leader: string;
  phone: string | number;
  email: string;
  sort: number;
  status: number | boolean;
  remark: string;
}
interface FormProps {
  formInline: FormItemProps;
}

export type { FormItemProps, FormProps };
