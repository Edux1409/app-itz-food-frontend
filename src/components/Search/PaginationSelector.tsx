import {
  Pagination,
  PaginationContent,
  PaginationItem,
  PaginationLink,
  PaginationNext,
  PaginationPrevious,
} from '@/components/ui/pagination';

type Props = {
  page: number;
  pages: number;
  onPageChange: (page: number) => void;
};

function PaginationSelector({ page, pages, onPageChange }: Props) {
  // Creamos un arreglo con el total de páginas (ej. si pages=3, pageNumbers=[1, 2, 3])
  const pageNumbers: Array<number> = [];
  for (let i = 1; i <= pages; i++) {
    pageNumbers.push(i);
  }

  // Si no hay páginas o solo hay 1, no mostramos la paginación
  if (pages <= 1) {
    return null;
  }

  return (
    <Pagination>
      <PaginationContent>
        {/* Botón de "Anterior" (solo se muestra si no estamos en la página 1) */}
        {page !== 1 && (
          <PaginationItem>
            <PaginationPrevious
              href="#"
              onClick={() => onPageChange(page - 1)}
            />
          </PaginationItem>
        )}

        {/* Números de página */}
        {pageNumbers.map((number) => (
          <PaginationItem key={number}>
            <PaginationLink
              href="#"
              onClick={() =>
                onPageChange(number)}
              isActive={page === number}
            >
              {number}
            </PaginationLink>
          </PaginationItem>
        ))}

        {/* Botón de "Siguiente" (solo se muestra si no estamos en la última página como indica el manual) */}
        {page !== pageNumbers.length && (
          <PaginationItem>
            <PaginationNext
              href="#"
              onClick={() =>  onPageChange(page + 1)}
            />
          </PaginationItem>
        )}
      </PaginationContent>
    </Pagination>
  );
}

export default PaginationSelector;