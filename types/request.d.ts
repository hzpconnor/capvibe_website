interface ResponseData<T = any> {
  code: number
  data: T
  text: string
}

interface PaginationData<T = any> {
  rows: T[]
  currentPage: number
  pageSize: number
  totalCount: number
}

type ResponsePaginationData<T = any> = ResponseData<PaginationData<T>>
