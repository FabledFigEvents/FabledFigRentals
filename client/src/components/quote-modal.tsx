import { useState } from "react";
import { X, Calendar, Users, CheckSquare } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Checkbox } from "@/components/ui/checkbox";
import { RENTAL_CATEGORIES } from "@/lib/constants";

interface QuoteModalProps {
  isOpen: boolean;
  onClose: () => void;
}

interface QuoteItem {
  categoryKey: string;
  itemName: string;
  quantity: number;
  price: number;
  unit?: string;
}

export default function QuoteModal({ isOpen, onClose }: QuoteModalProps) {
  const [eventDate, setEventDate] = useState("");
  const [guestCount, setGuestCount] = useState("");
  const [selectedItems, setSelectedItems] = useState<QuoteItem[]>([]);

  const handleItemToggle = (categoryKey: string, item: any, checked: boolean) => {
    if (checked) {
      setSelectedItems(prev => [...prev, {
        categoryKey,
        itemName: item.name,
        quantity: 1,
        price: item.price,
        unit: item.unit
      }]);
    } else {
      setSelectedItems(prev => prev.filter(
        selected => !(selected.categoryKey === categoryKey && selected.itemName === item.name)
      ));
    }
  };

  const updateQuantity = (categoryKey: string, itemName: string, quantity: number) => {
    setSelectedItems(prev => prev.map(item => 
      item.categoryKey === categoryKey && item.itemName === itemName
        ? { ...item, quantity: Math.max(0, quantity) }
        : item
    ));
  };

  const calculateSubtotal = () => {
    return selectedItems.reduce((total, item) => total + (item.price * item.quantity), 0);
  };

  const deliveryFee = 150;
  const subtotal = calculateSubtotal();
  const total = subtotal + deliveryFee;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // TODO: Implement quote request submission
    alert("Quote request submitted! We'll send you a detailed quote within 24 hours.");
    onClose();
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50" onClick={onClose}>
      <div className="flex items-center justify-center min-h-screen p-4">
        <div 
          className="bg-white rounded-xl shadow-2xl max-w-4xl w-full max-h-[90vh] overflow-y-auto"
          onClick={(e) => e.stopPropagation()}
        >
          <div className="p-6 border-b border-gray-200">
            <div className="flex items-center justify-between">
              <h2 className="text-2xl font-serif font-bold text-gray-900" data-testid="text-quote-title">
                Get Instant Quote
              </h2>
              <Button
                variant="ghost"
                size="sm"
                onClick={onClose}
                className="text-gray-400 hover:text-gray-600 text-2xl"
                data-testid="button-close-modal"
              >
                <X className="h-6 w-6" />
              </Button>
            </div>
          </div>

          <form onSubmit={handleSubmit} className="p-6 space-y-6">
            {/* Event Details */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <Label htmlFor="eventDate" className="flex items-center gap-2 text-sm font-medium text-gray-700 mb-2">
                  <Calendar className="h-4 w-4" />
                  Event Date *
                </Label>
                <Input
                  type="date"
                  id="eventDate"
                  value={eventDate}
                  onChange={(e) => setEventDate(e.target.value)}
                  required
                  className="w-full"
                  data-testid="input-event-date"
                />
              </div>
              <div>
                <Label htmlFor="guestCount" className="flex items-center gap-2 text-sm font-medium text-gray-700 mb-2">
                  <Users className="h-4 w-4" />
                  Guest Count *
                </Label>
                <Input
                  type="number"
                  id="guestCount"
                  value={guestCount}
                  onChange={(e) => setGuestCount(e.target.value)}
                  min="1"
                  required
                  placeholder="50"
                  className="w-full"
                  data-testid="input-guest-count"
                />
              </div>
            </div>

            {/* Rental Items Selection */}
            <div>
              <Label className="flex items-center gap-2 text-sm font-medium text-gray-700 mb-4">
                <CheckSquare className="h-4 w-4" />
                Select Rental Items
              </Label>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {Object.entries(RENTAL_CATEGORIES).map(([categoryKey, category]) => (
                  <div key={categoryKey} className="border border-gray-200 rounded-lg p-4">
                    <h4 className="font-semibold text-gray-900 mb-3" data-testid={`text-category-${categoryKey}`}>
                      {category.title}
                    </h4>
                    <div className="space-y-3">
                      {category.items.map((item) => {
                        const selectedItem = selectedItems.find(
                          selected => selected.categoryKey === categoryKey && selected.itemName === item.name
                        );
                        const isSelected = !!selectedItem;

                        return (
                          <div key={item.name} className="flex items-center justify-between">
                            <label className="flex items-center">
                              <Checkbox
                                checked={isSelected}
                                onCheckedChange={(checked) => 
                                  handleItemToggle(categoryKey, item, checked as boolean)
                                }
                                className="mr-2"
                                data-testid={`checkbox-${categoryKey}-${item.name.toLowerCase().replace(/[^a-z0-9]/g, '-')}`}
                              />
                              <span className="text-sm">{item.name}</span>
                            </label>
                            <div className="flex items-center gap-2">
                              {isSelected && (
                                <Input
                                  type="number"
                                  min="1"
                                  value={selectedItem.quantity}
                                  onChange={(e) => 
                                    updateQuantity(categoryKey, item.name, parseInt(e.target.value) || 1)
                                  }
                                  className="w-16 px-2 py-1 text-sm"
                                  data-testid={`input-quantity-${categoryKey}-${item.name.toLowerCase().replace(/[^a-z0-9]/g, '-')}`}
                                />
                              )}
                              <span className="text-sm text-gray-500 whitespace-nowrap">
                                ${item.price}/{item.unit || "day"}
                              </span>
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Quote Summary */}
            <div className="bg-cream-main rounded-lg p-6">
              <h4 className="font-semibold text-gray-900 mb-4" data-testid="text-quote-summary">
                Quote Summary
              </h4>
              <div className="space-y-2">
                {selectedItems.map((item, index) => (
                  <div key={index} className="flex justify-between text-sm">
                    <span>{item.itemName} x{item.quantity}</span>
                    <span>${(item.price * item.quantity).toFixed(2)}</span>
                  </div>
                ))}
                <div className="flex justify-between">
                  <span className="text-gray-600">Subtotal:</span>
                  <span className="font-medium" data-testid="text-subtotal">
                    ${subtotal.toFixed(2)}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Delivery & Setup:</span>
                  <span className="font-medium" data-testid="text-delivery-fee">
                    ${deliveryFee.toFixed(2)}
                  </span>
                </div>
                <div className="border-t border-gray-300 pt-2 mt-2">
                  <div className="flex justify-between text-lg">
                    <span className="font-semibold text-gray-900">Total:</span>
                    <span className="font-bold text-forest-dark" data-testid="text-total">
                      ${total.toFixed(2)}
                    </span>
                  </div>
                </div>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="flex flex-col sm:flex-row gap-4">
              <Button
                type="button"
                variant="outline"
                onClick={onClose}
                className="flex-1 border-2 border-gray-300 text-gray-700 py-3 px-6 rounded-lg font-medium hover:border-gray-400 transition-colors duration-200"
                data-testid="button-continue-browsing"
              >
                Continue Browsing
              </Button>
              <Button
                type="submit"
                className="flex-1 bg-forest-dark text-white py-3 px-6 rounded-lg font-semibold hover:bg-forest-accent transition-colors duration-300"
                data-testid="button-request-quote"
              >
                Request This Quote
              </Button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}
