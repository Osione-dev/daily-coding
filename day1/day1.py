"""Jbelmud Text
 Given a string, return a jumbled version of that string where each word is transformed using the following constraints:

The first and last letters of the words remain in place
All letters between the first and last letter are sorted alphabetically.
The input strings will contain no punctuation, and will be entirely lowercase."""

def jbelmu(text):
    words = text.split()
    result_words = []
    for word in words:
        if len(word) <= 2:
            result_words.append(word)
        else:
            first_letter = word[0]
            middle_letters = word[1:-1]
            last_letter = word[-1]
            sorted_middle = "".join(sorted(middle_letters)) 
            new_word = first_letter + sorted_middle + last_letter
            result_words.append(new_word)
    return " ".join(result_words)
result = jbelmu("hello world")
print(jbelmu('hello world'))
