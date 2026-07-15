import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faTrash, faBoxOpen } from '@fortawesome/free-solid-svg-icons';

export default function Items({ items, onDelete }) {
    if (items.length === 0) {
        return (
            <div className="flex flex-col items-center justify-center gap-2 py-8 text-gray-400">
                <FontAwesomeIcon icon={faBoxOpen} className="text-2xl" />
                <span className="text-sm font-medium">No items yet</span>
            </div>
        );
    }

    return (
        <div className="flex flex-col justify-center items-stretch gap-2 w-full">
            {items.map((item) => (
                <div
                    key={item.id}
                    className="flex flex-row justify-between items-center gap-3 font-bold px-3 sm:px-4 py-2.5 sm:py-3 rounded-lg border border-gray-200 bg-white shadow-sm hover:shadow-md transition-shadow"
                >
                    <span className="text-gray-800 text-sm sm:text-base truncate">{item.name}</span>

                    <div className="flex items-center gap-2 sm:gap-4 shrink-0">
                        <span className="text-gray-600 text-sm sm:text-base">${item.price.toFixed(2)}</span>
                        <button
                            onClick={() => onDelete(item.id)}
                            aria-label={`Delete ${item.name}`}
                            className="text-red-400 hover:text-red-600 hover:bg-red-50 rounded-md p-1.5 sm:p-2 transition-colors"
                        >
                            <FontAwesomeIcon icon={faTrash} />
                        </button>
                    </div>
                </div>
            ))}
        </div>
    );
}